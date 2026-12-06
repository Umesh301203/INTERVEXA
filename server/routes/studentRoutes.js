const express = require('express');
const {
  getStudentDashboard,
  getStudentAnalytics,
  getStudentProfile,
  updateStudentProfile,
  updateOnboardingStatus,
  uploadProfilePicture,
  removeProfilePicture,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { uploadAvatarMiddleware } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);

router.get('/dashboard', getStudentDashboard);
router.get('/analytics', getStudentAnalytics);
router.get('/profile', getStudentProfile);
router.put('/profile', updateStudentProfile);
router.post('/profile/picture', uploadAvatarMiddleware, uploadProfilePicture);
router.delete('/profile/picture', removeProfilePicture);
router.patch('/onboarding', updateOnboardingStatus);

module.exports = router;
