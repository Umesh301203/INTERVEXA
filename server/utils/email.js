const nodemailer = require('nodemailer');

const PLACEHOLDER_VALUES = new Set([
  'your_smtp_email_here',
  'your_smtp_app_password_here',
  'your_email@example.com',
]);

/**
 * Checks whether all required SMTP environment variables are configured.
 */
const isSmtpConfigured = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return false;
  }

  if (
    PLACEHOLDER_VALUES.has(SMTP_USER.trim()) ||
    PLACEHOLDER_VALUES.has(SMTP_PASS.trim())
  ) {
    return false;
  }

  return true;
};

/**
 * Creates a Nodemailer transporter using environment variables.
 */
const createTransporter = () => {
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Sends a password reset email with a single-use reset link.
 * Never logs the reset token or SMTP credentials.
 */
const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  if (!isSmtpConfigured()) {
    const err = new Error('SMTP email delivery is not configured.');
    err.code = 'SMTP_NOT_CONFIGURED';
    throw err;
  }

  const transporter = createTransporter();
  const fromAddress =
    process.env.SMTP_FROM || `INTERVEXA <${process.env.SMTP_USER}>`;
  const safeName = escapeHtml(name || 'User');

  await transporter.sendMail({
    from: fromAddress,
    to,
    subject: 'INTERVEXA – Password Reset Request',
    text: [
      `Hello ${name || 'User'},`,
      '',
      'We received a request to reset your INTERVEXA account password.',
      'Open the link below within 15 minutes to set a new password:',
      resetUrl,
      '',
      'If you did not request this change, you can safely ignore this email.',
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 560px;">
        <h2 style="color: #6d28d9; margin-bottom: 12px;">Reset Your INTERVEXA Password</h2>
        <p>Hello ${safeName},</p>
        <p>We received a request to reset your INTERVEXA account password. Click the button below within <strong>15 minutes</strong> to choose a new password:</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background: #7c3aed; color: #ffffff; padding: 12px 22px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">
            Reset Password
          </a>
        </p>
        <p style="font-size: 13px; color: #475569;">If you did not request a password reset, you can safely ignore this email.</p>
      </div>
    `,
  });
};

module.exports = {
  isSmtpConfigured,
  sendPasswordResetEmail,
};
