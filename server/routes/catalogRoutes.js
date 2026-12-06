const express = require('express');
const { getCatalogStreams } = require('../controllers/streamController');
const { getCatalogSubjects } = require('../controllers/subjectController');
const { getCatalogTopics } = require('../controllers/topicController');
const {
  getCatalogQuestions,
  getCatalogOptions,
} = require('../controllers/questionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Read-only catalog endpoints accessible to authenticated students and admins
router.use(protect);

router.get('/options', getCatalogOptions);
router.get('/streams', getCatalogStreams);
router.get('/subjects', getCatalogSubjects);
router.get('/topics', getCatalogTopics);
router.get('/questions', getCatalogQuestions);

module.exports = router;
