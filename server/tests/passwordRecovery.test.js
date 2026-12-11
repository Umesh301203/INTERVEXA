const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const http = require('http');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const User = require('../models/User');
const emailService = require('../utils/email');
const { protect } = require('../middleware/authMiddleware');
const {
  loginUser,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');
const authRoutes = require('../routes/authRoutes');

const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
};

describe('email utility & Brevo SMTP hardening', () => {
  it('requires explicit SMTP_FROM and valid host/port/auth without accepting placeholders', () => {
    const saved = {
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_PORT: process.env.SMTP_PORT,
      SMTP_SECURE: process.env.SMTP_SECURE,
      SMTP_USER: process.env.SMTP_USER,
      SMTP_PASS: process.env.SMTP_PASS,
      SMTP_FROM: process.env.SMTP_FROM,
    };

    try {
      process.env.SMTP_HOST = 'smtp-relay.brevo.com';
      process.env.SMTP_PORT = '587';
      process.env.SMTP_USER = 'login@smtp-brevo.com';
      process.env.SMTP_PASS = 'brevo-key';
      delete process.env.SMTP_FROM;
      assert.equal(emailService.isSmtpConfigured(), false);

      process.env.SMTP_FROM = 'your_verified_sender_email_here';
      assert.equal(emailService.isSmtpConfigured(), false);

      process.env.SMTP_FROM = 'INTERVEXA <verified@example.com>';
      assert.equal(emailService.isSmtpConfigured(), true);
    } finally {
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    }
  });

  it('creates transporter with timeouts and sends mocked reset email without real network calls', async () => {
    const origCreateTransport = nodemailer.createTransport;
    const saved = {
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_PORT: process.env.SMTP_PORT,
      SMTP_SECURE: process.env.SMTP_SECURE,
      SMTP_USER: process.env.SMTP_USER,
      SMTP_PASS: process.env.SMTP_PASS,
      SMTP_FROM: process.env.SMTP_FROM,
    };
    let capturedTransportOpts = null;
    let capturedMail = null;

    try {
      process.env.SMTP_HOST = 'smtp-relay.brevo.com';
      process.env.SMTP_PORT = '587';
      process.env.SMTP_SECURE = 'false';
      process.env.SMTP_USER = 'brevo-user';
      process.env.SMTP_PASS = 'brevo-pass';
      process.env.SMTP_FROM = 'INTERVEXA <no-reply@example.com>';

      nodemailer.createTransport = (opts) => {
        capturedTransportOpts = opts;
        return {
          sendMail: async (mail) => {
            capturedMail = mail;
            return { messageId: 'mocked-msg-1' };
          },
        };
      };

      await emailService.sendPasswordResetEmail({
        to: 'student@example.com',
        name: 'Asha <script>',
        resetUrl: 'https://intervexa.vercel.app/reset-password/abcdef1234',
      });

      assert.equal(capturedTransportOpts.host, 'smtp-relay.brevo.com');
      assert.equal(capturedTransportOpts.port, 587);
      assert.equal(capturedTransportOpts.secure, false);
      assert.equal(capturedTransportOpts.connectionTimeout, 10000);
      assert.equal(capturedTransportOpts.greetingTimeout, 10000);
      assert.equal(capturedTransportOpts.socketTimeout, 15000);
      assert.equal(capturedMail.from, 'INTERVEXA <no-reply@example.com>');
      assert.equal(capturedMail.to, 'student@example.com');
      assert.ok(capturedMail.html.includes('Asha &lt;script&gt;'));
      assert.ok(capturedMail.text.includes('https://intervexa.vercel.app/reset-password/abcdef1234'));
    } finally {
      nodemailer.createTransport = origCreateTransport;
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    }
  });
});

describe('forgotPassword & resetPassword controller security', () => {
  it('returns 503 when SMTP is unconfigured and 200 generic response for unknown emails', async () => {
    const origIsConfigured = emailService.isSmtpConfigured;
    const origSend = emailService.sendPasswordResetEmail;
    const origFindOne = User.findOne;
    const origFrontendUrl = process.env.FRONTEND_URL;

    try {
      emailService.isSmtpConfigured = () => false;
      const res503 = createMockRes();
      await forgotPassword({ body: { email: 'user@example.com' } }, res503, (e) => { throw e; });
      assert.equal(res503.statusCode, 503);
      assert.equal(res503.body.code, 'SMTP_NOT_CONFIGURED');

      emailService.isSmtpConfigured = () => true;
      process.env.FRONTEND_URL = 'https://intervexa.vercel.app';
      let sendCalled = false;
      emailService.sendPasswordResetEmail = async () => { sendCalled = true; };
      User.findOne = async () => null;

      const res200 = createMockRes();
      await forgotPassword({ body: { email: 'missing@example.com' } }, res200, (e) => { throw e; });
      assert.equal(res200.statusCode, 200);
      assert.equal(
        res200.body.message,
        'If an account with that email exists, a password reset link has been sent.'
      );
      assert.equal(sendCalled, false);
    } finally {
      emailService.isSmtpConfigured = origIsConfigured;
      emailService.sendPasswordResetEmail = origSend;
      User.findOne = origFindOne;
      if (origFrontendUrl === undefined) delete process.env.FRONTEND_URL;
      else process.env.FRONTEND_URL = origFrontendUrl;
    }
  });

  it('stores sha256 hashed 15-min token, prefers FRONTEND_URL over CLIENT_URL, and rolls back on mail failure', async () => {
    const origIsConfigured = emailService.isSmtpConfigured;
    const origSend = emailService.sendPasswordResetEmail;
    const origFindOne = User.findOne;
    const origFrontendUrl = process.env.FRONTEND_URL;
    const origClientUrl = process.env.CLIENT_URL;

    try {
      emailService.isSmtpConfigured = () => true;
      process.env.CLIENT_URL = 'http://localhost:5173,https://other.vercel.app';
      process.env.FRONTEND_URL = 'https://intervexa.vercel.app/';

      let sentPayload = null;
      emailService.sendPasswordResetEmail = async (payload) => {
        sentPayload = payload;
      };

      const fakeUser = {
        email: 'student@example.com',
        name: 'Student',
        resetPasswordToken: undefined,
        resetPasswordExpires: undefined,
        saveCount: 0,
        save: async function save() {
          this.saveCount += 1;
        },
      };
      User.findOne = async () => fakeUser;

      const beforeMs = Date.now();
      const resOk = createMockRes();
      await forgotPassword({ body: { email: 'student@example.com' } }, resOk, (e) => { throw e; });
      const afterMs = Date.now();

      assert.equal(resOk.statusCode, 200);
      assert.ok(sentPayload.resetUrl.startsWith('https://intervexa.vercel.app/reset-password/'));

      const rawToken = sentPayload.resetUrl.split('/').pop();
      assert.equal(rawToken.length, 64);
      const expectedHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      assert.equal(fakeUser.resetPasswordToken, expectedHash);
      assert.notEqual(fakeUser.resetPasswordToken, rawToken);

      const ttlMs = fakeUser.resetPasswordExpires.getTime();
      assert.ok(ttlMs >= beforeMs + 15 * 60 * 1000 - 1000);
      assert.ok(ttlMs <= afterMs + 15 * 60 * 1000 + 1000);

      // Failure rollback test + CLIENT_URL fallback when FRONTEND_URL omitted
      delete process.env.FRONTEND_URL;
      emailService.sendPasswordResetEmail = async (payload) => {
        sentPayload = payload;
        throw new Error('SMTP down');
      };
      const origErrLog = console.error;
      console.error = () => {};
      const resErr = createMockRes();
      try {
        await forgotPassword({ body: { email: 'student@example.com' } }, resErr, (e) => { throw e; });
      } finally {
        console.error = origErrLog;
      }

      assert.equal(resErr.statusCode, 500);
      assert.ok(sentPayload.resetUrl.startsWith('http://localhost:5173/reset-password/'));
      assert.equal(fakeUser.resetPasswordToken, undefined);
      assert.equal(fakeUser.resetPasswordExpires, undefined);
    } finally {
      emailService.isSmtpConfigured = origIsConfigured;
      emailService.sendPasswordResetEmail = origSend;
      User.findOne = origFindOne;
      if (origFrontendUrl === undefined) delete process.env.FRONTEND_URL;
      else process.env.FRONTEND_URL = origFrontendUrl;
      if (origClientUrl === undefined) delete process.env.CLIENT_URL;
      else process.env.CLIENT_URL = origClientUrl;
    }
  });

  it('rejects invalid/expired tokens, hashes new password, clears token (single-use), and invalidates old JWTs while preserving fresh login', async () => {
    const origFindOne = User.findOne;
    const origFindById = User.findById;
    const origSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = 'test_jwt_secret_for_recovery_suite';

    try {
      // Whitespace-only & >128 password validation
      const resBlank = createMockRes();
      await resetPassword(
        { params: { token: 'abc' }, body: { password: '      ', confirmPassword: '      ' } },
        resBlank,
        (e) => { throw e; }
      );
      assert.equal(resBlank.statusCode, 400);

      const longPw = 'a'.repeat(129);
      const resLong = createMockRes();
      await resetPassword(
        { params: { token: 'abc' }, body: { password: longPw, confirmPassword: longPw } },
        resLong,
        (e) => { throw e; }
      );
      assert.equal(resLong.statusCode, 400);

      const rawToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

      const storedUser = {
        _id: '507f1f77bcf86cd799439099',
        name: 'Student',
        email: 'student@example.com',
        role: 'student',
        password: await bcrypt.hash('OldPassword123!', 10),
        resetPasswordToken: hashedToken,
        resetPasswordExpires: new Date(Date.now() + 10 * 60 * 1000),
        passwordChangedAt: null,
        save: async () => {},
      };

      // Simulate old JWT issued 10 seconds before password reset
      const nowSec = Math.floor(Date.now() / 1000);
      const oldToken = jwt.sign(
        { id: storedUser._id, role: 'student', iat: nowSec - 10 },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      User.findOne = (query) => ({
        select: async () => {
          if (
            query.resetPasswordToken === storedUser.resetPasswordToken &&
            storedUser.resetPasswordExpires &&
            storedUser.resetPasswordExpires > query.resetPasswordExpires.$gt
          ) {
            return storedUser;
          }
          return null;
        },
      });

      const resReset = createMockRes();
      await resetPassword(
        {
          params: { token: rawToken },
          body: { password: 'NewSecurePassword!9', confirmPassword: 'NewSecurePassword!9' },
        },
        resReset,
        (e) => { throw e; }
      );

      assert.equal(resReset.statusCode, 200);
      assert.equal(storedUser.resetPasswordToken, undefined);
      assert.equal(storedUser.resetPasswordExpires, undefined);
      assert.ok(storedUser.passwordChangedAt instanceof Date);
      assert.equal(await bcrypt.compare('NewSecurePassword!9', storedUser.password), true);

      // Reusing same token fails (single-use)
      const resReuse = createMockRes();
      await resetPassword(
        {
          params: { token: rawToken },
          body: { password: 'AnotherPassword!1', confirmPassword: 'AnotherPassword!1' },
        },
        resReuse,
        (e) => { throw e; }
      );
      assert.equal(resReuse.statusCode, 400);

      // Old JWT issued before passwordChangedAt is rejected by protect()
      User.findById = async () => storedUser;
      const resOldJwt = createMockRes();
      let oldNext = false;
      await protect({ headers: { authorization: `Bearer ${oldToken}` } }, resOldJwt, () => {
        oldNext = true;
      });
      assert.equal(oldNext, false);
      assert.equal(resOldJwt.statusCode, 401);

      // Normal login after reset issues a fresh JWT that passes protect()
      User.findOne = () => ({
        select: async () => storedUser,
      });
      const resLogin = createMockRes();
      await loginUser(
        { body: { email: 'student@example.com', password: 'NewSecurePassword!9' } },
        resLogin,
        (e) => { throw e; }
      );
      assert.equal(resLogin.statusCode, 200);
      assert.ok(resLogin.body.token);

      const reqFresh = { headers: { authorization: `Bearer ${resLogin.body.token}` } };
      const resFresh = createMockRes();
      let freshNext = false;
      await protect(reqFresh, resFresh, () => {
        freshNext = true;
      });
      assert.equal(freshNext, true);
      assert.equal(reqFresh.user._id, storedUser._id);
    } finally {
      User.findOne = origFindOne;
      User.findById = origFindById;
      if (origSecret === undefined) delete process.env.JWT_SECRET;
      else process.env.JWT_SECRET = origSecret;
    }
  });
});

describe('authRoutes rate limiting', () => {
  it('enforces 5/15m on /forgot-password and 10/15m on /reset-password/:token with HTTP 429', async () => {
    const app = express();
    app.use(express.json());
    app.use('/api/auth', authRoutes);

    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}/api/auth`;

    try {
      for (let i = 0; i < 5; i++) {
        const res = await fetch(`${base}/forgot-password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'not-an-email' }),
        });
        assert.equal(res.status, 400);
      }
      const res429Forgot = await fetch(`${base}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'not-an-email' }),
      });
      assert.equal(res429Forgot.status, 429);
      const bodyForgot = await res429Forgot.json();
      assert.equal(bodyForgot.code, 'RATE_LIMITED');

      for (let i = 0; i < 10; i++) {
        const res = await fetch(`${base}/reset-password/test-token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: '123', confirmPassword: '123' }),
        });
        assert.equal(res.status, 400);
      }
      const res429Reset = await fetch(`${base}/reset-password/test-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: '123', confirmPassword: '123' }),
      });
      assert.equal(res429Reset.status, 429);
      const bodyReset = await res429Reset.json();
      assert.equal(bodyReset.code, 'RATE_LIMITED');
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });
});

describe('ResetPasswordPage frontend validation rules alignment', () => {
  it('enforces whitespace rejection and 128-char maximum in ResetPasswordPage.jsx', () => {
    const source = fs.readFileSync(
      path.resolve(__dirname, '../../client/src/pages/ResetPasswordPage.jsx'),
      'utf8'
    );
    assert.ok(source.includes('!form.password.trim()'));
    assert.ok(source.includes('form.password.length > 128'));
  });
});
