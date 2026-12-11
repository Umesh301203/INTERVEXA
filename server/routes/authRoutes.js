const express = require('express');
const { rateLimit } = require('express-rate-limit');
const {
  registerStudent,
  loginUser,
  getCurrentUser,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const createRecoveryRateLimiter = (limit, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      code: 'RATE_LIMITED',
      message,
    },
  });

const forgotPasswordLimiter = createRecoveryRateLimiter(
  5,
  'Too many password reset requests from this IP. Please try again after 15 minutes.'
);

const resetPasswordLimiter = createRecoveryRateLimiter(
  10,
  'Too many password reset attempts from this IP. Please try again after 15 minutes.'
);

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginUser);
router.get('/me', protect, getCurrentUser);
router.post('/forgot-password', forgotPasswordLimiter, forgotPassword);
router.post('/reset-password/:token', resetPasswordLimiter, resetPassword);

module.exports = router;
