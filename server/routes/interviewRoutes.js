const express = require('express');
const {
  checkAvailability,
  startInterview,
  getInterviewHistory,
  getActiveInterview,
  saveInterviewAnswer,
  submitInterview,
  getInterviewResult,
} = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All interview routes require valid JWT authentication
router.use(protect);

router.get('/availability', checkAvailability);
router.get('/history', getInterviewHistory);
router.post('/start', startInterview);
router.get('/:id', getActiveInterview);
router.patch('/:id/answers', saveInterviewAnswer);
router.post('/:id/submit', submitInterview);
router.get('/:id/result', getInterviewResult);

module.exports = router;
