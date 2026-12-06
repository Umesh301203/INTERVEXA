const express = require('express');
const { getAdminSummary } = require('../controllers/adminController');
const {
  getAdminStreams,
  createStream,
  updateStream,
  toggleStreamStatus,
  deleteStream,
} = require('../controllers/streamController');
const {
  getAdminSubjects,
  createSubject,
  updateSubject,
  toggleSubjectStatus,
  deleteSubject,
} = require('../controllers/subjectController');
const {
  getAdminTopics,
  createTopic,
  updateTopic,
  toggleTopicStatus,
  deleteTopic,
} = require('../controllers/topicController');
const {
  getAdminQuestions,
  createQuestion,
  updateQuestion,
  toggleQuestionStatus,
  deleteQuestion,
} = require('../controllers/questionController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all admin routes with JWT + admin-only authorization
router.use(protect, requireAdmin);

// Dashboard overview stats
router.get('/summary', getAdminSummary);

// Streams CRUD
router.get('/streams', getAdminStreams);
router.post('/streams', createStream);
router.put('/streams/:id', updateStream);
router.patch('/streams/:id/status', toggleStreamStatus);
router.delete('/streams/:id', deleteStream);

// Subjects CRUD
router.get('/subjects', getAdminSubjects);
router.post('/subjects', createSubject);
router.put('/subjects/:id', updateSubject);
router.patch('/subjects/:id/status', toggleSubjectStatus);
router.delete('/subjects/:id', deleteSubject);

// Topics CRUD
router.get('/topics', getAdminTopics);
router.post('/topics', createTopic);
router.put('/topics/:id', updateTopic);
router.patch('/topics/:id/status', toggleTopicStatus);
router.delete('/topics/:id', deleteTopic);

// Questions CRUD
router.get('/questions', getAdminQuestions);
router.post('/questions', createQuestion);
router.put('/questions/:id', updateQuestion);
router.patch('/questions/:id/status', toggleQuestionStatus);
router.delete('/questions/:id', deleteQuestion);

module.exports = router;
