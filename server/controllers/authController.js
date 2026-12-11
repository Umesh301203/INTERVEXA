const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const emailService = require('../utils/email');

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const RESET_TOKEN_TTL_MS = 15 * 60 * 1000;

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  education: user.education || '',
  stream: user.stream || '',
  course: user.course || '',
  college: user.college || '',
  skills: Array.isArray(user.skills) ? user.skills : [],
  profilePicture: user.profilePicture || '',
  onboardingStatus:
    user.role === 'admin'
      ? 'completed'
      : user.onboardingStatus || 'completed',
  createdAt: user.createdAt,
});

const signToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }

  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const normalizeSkills = (skillsInput) => {
  if (Array.isArray(skillsInput)) {
    return skillsInput
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  if (typeof skillsInput === 'string') {
    return skillsInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const hashResetToken = (rawToken) =>
  crypto.createHash('sha256').update(rawToken).digest('hex');

const resolveFrontendBaseUrl = () => {
  const configuredFrontend = String(process.env.FRONTEND_URL || '').trim();
  const fallbackClient = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')[0]
    .trim();
  const candidate = configuredFrontend || fallbackClient || 'http://localhost:5173';

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    const err = new Error('Frontend reset URL configuration is invalid.');
    err.statusCode = 500;
    throw err;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    const err = new Error('Frontend reset URL must use http or https protocol.');
    err.statusCode = 500;
    throw err;
  }

  return `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`.replace(/\/+$/, '');
};

/**
 * POST /api/auth/register
 * Registers a new student account only (never allows public admin registration).
 */
const registerStudent = async (req, res, next) => {
  try {
    const body = req.body || {};
    const {
      name,
      email,
      password,
      education = '',
      stream = '',
      course = '',
      skills = [],
    } = body;

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name is required and must be at least 2 characters.',
      });
    }

    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!password || !String(password).trim() || String(password).length < 6 || String(password).length > 128) {
      return res.status(400).json({
        success: false,
        message: 'Password must be between 6 and 128 characters long.',
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const hashedPassword = await bcrypt.hash(String(password), 12);

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'student',
      education: String(education || '').trim(),
      stream: String(stream || '').trim(),
      course: String(course || '').trim(),
      skills: normalizeSkills(skills),
      onboardingStatus: 'pending',
    });

    const token = signToken(user);

    return res.status(201).json({
      success: true,
      message: 'Student account created successfully.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({
        success: false,
        message: firstError || 'Invalid registration details.',
      });
    }
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Authenticates a student or admin user and returns a JWT token + profile.
 */
const loginUser = async (req, res, next) => {
  try {
    const body = req.body || {};
    const { email, password } = body;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail) || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both a valid email and password.',
      });
    }

    const user = await User.findOne({ email: normalizedEmail }).select(
      '+password'
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isPasswordValid = await bcrypt.compare(
      String(password),
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signToken(user);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Returns the authenticated user's profile.
 */
const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: sanitizeUser(req.user),
  });
};

/**
 * POST /api/auth/forgot-password
 * Issues a single-use, 15-minute reset token (stored hashed) and sends it via SMTP.
 * Reports clearly if SMTP is not configured without pretending an email was sent.
 */
const forgotPassword = async (req, res, next) => {
  try {
    const body = req.body || {};
    const normalizedEmail = String(body.email || '').trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!emailService.isSmtpConfigured()) {
      return res.status(503).json({
        success: false,
        code: 'SMTP_NOT_CONFIGURED',
        message:
          'Password reset email delivery is not configured yet. Please configure SMTP settings in server/.env.',
      });
    }

    const clientBaseUrl = resolveFrontendBaseUrl();

    const genericResponse = {
      success: true,
      message:
        'If an account with that email exists, a password reset link has been sent.',
    };

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(200).json(genericResponse);
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = hashResetToken(rawToken);

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + RESET_TOKEN_TTL_MS);
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${clientBaseUrl}/reset-password/${rawToken}`;

    try {
      await emailService.sendPasswordResetEmail({
        to: user.email,
        name: user.name,
        resetUrl,
      });

      return res.status(200).json(genericResponse);
    } catch (mailError) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save({ validateBeforeSave: false });

      console.error(`Password reset email delivery error: ${mailError.message}`);
      return res.status(500).json({
        success: false,
        message: 'Unable to send password reset email. Please try again later.',
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/reset-password/:token
 * Validates reset token, updates hashed password, and invalidates token after use.
 */
const resetPassword = async (req, res, next) => {
  try {
    const rawToken = String(req.params.token || '').trim();
    const body = req.body || {};
    const { password, confirmPassword } = body;

    if (!rawToken) {
      return res.status(400).json({
        success: false,
        message: 'Password reset token is required.',
      });
    }

    if (!password || !String(password).trim() || String(password).length < 6 || String(password).length > 128) {
      return res.status(400).json({
        success: false,
        message: 'New password must be between 6 and 128 characters long.',
      });
    }

    if (
      confirmPassword !== undefined &&
      String(confirmPassword) !== String(password)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match.',
      });
    }

    const hashedToken = hashResetToken(rawToken);

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+password +resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Password reset link is invalid or has expired.',
      });
    }

    user.password = await bcrypt.hash(String(password), 12);
    user.passwordChangedAt = new Date();
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.status(200).json({
      success: true,
      message:
        'Your password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerStudent,
  loginUser,
  getCurrentUser,
  forgotPassword,
  resetPassword,
};
