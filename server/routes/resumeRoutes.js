const express = require('express');
const {
  getMyResumes,
  uploadResume,
  setActiveResume,
  downloadResume,
  deleteResume,
  getResumeAnalysis,
  getActiveResumeInsights,
  getResumeInsightsById,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');
const { uploadResumeMiddleware } = require('../middleware/uploadMiddleware');

const router = express.Router();

// All resume endpoints require authentication and enforce student ownership
router.use(protect);

router.get('/', getMyResumes);
router.get('/active/insights', getActiveResumeInsights);
router.post('/', uploadResumeMiddleware, uploadResume);
router.patch('/:id/active', setActiveResume);
router.get('/:id/insights', getResumeInsightsById);
router.get('/:id/analysis', getResumeAnalysis);
router.get('/:id/download', downloadResume);
router.delete('/:id', deleteResume);

module.exports = router;
