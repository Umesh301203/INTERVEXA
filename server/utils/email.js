const nodemailer = require('nodemailer');

const PLACEHOLDER_VALUES = new Set([
  'your_smtp_email_here',
  'your_smtp_app_password_here',
  'your_email@example.com',
  'your_smtp_user_here',
  'your_smtp_pass_here',
  'your_smtp_from_here',
  'your_brevo_smtp_login_here',
  'your_brevo_smtp_key_here',
  'your_verified_sender_email_here',
]);

/**
 * Checks whether all required SMTP environment variables (including explicit SMTP_FROM) are configured.
 */
const isSmtpConfigured = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  const host = String(SMTP_HOST || '').trim();
  const port = Number(SMTP_PORT);
  const user = String(SMTP_USER || '').trim();
  const pass = String(SMTP_PASS || '').trim();
  const from = String(SMTP_FROM || '').trim();

  if (!host || !Number.isInteger(port) || port <= 0 || !user || !pass || !from) {
    return false;
  }

  if (
    PLACEHOLDER_VALUES.has(host) ||
    PLACEHOLDER_VALUES.has(user) ||
    PLACEHOLDER_VALUES.has(pass) ||
    PLACEHOLDER_VALUES.has(from)
  ) {
    return false;
  }

  return true;
};

/**
 * Creates a hardened Nodemailer SMTP transporter (compatible with Brevo SMTP).
 */
const createTransporter = () => {
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure =
    String(process.env.SMTP_SECURE || '').trim().toLowerCase() === 'true' ||
    port === 465;

  return nodemailer.createTransport({
    host: String(process.env.SMTP_HOST || '').trim(),
    port,
    secure,
    auth: {
      user: String(process.env.SMTP_USER || '').trim(),
      pass: String(process.env.SMTP_PASS || '').trim(),
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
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
 * Requires explicit SMTP_FROM and never logs reset tokens or credentials.
 */
const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  if (!isSmtpConfigured()) {
    const err = new Error('SMTP email delivery is not configured.');
    err.code = 'SMTP_NOT_CONFIGURED';
    throw err;
  }

  const transporter = createTransporter();
  const fromAddress = String(process.env.SMTP_FROM).trim();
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
  createTransporter,
  sendPasswordResetEmail,
};
