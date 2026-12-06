const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const {
  isValidObjectId,
  escapeRegex,
  parsePagination,
  asTrimmedString,
  parseActiveFilter,
  parseBooleanInput,
  handleWriteError,
} = require('../utils/queryHelpers');

const VALID_TYPES = new Set(['mcq', 'text']);
const VALID_CATEGORIES = new Set(['technical', 'hr']);
const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

const validateQuestionPayload = async (rawBody, existing = null) => {
  const body = rawBody || {};
  const type = body.type !== undefined ? String(body.type).toLowerCase() : existing?.type;
  const category =
    body.category !== undefined
      ? String(body.category).toLowerCase()
      : existing?.category || 'technical';
  const difficulty =
    body.difficulty !== undefined
      ? String(body.difficulty).toLowerCase()
      : existing?.difficulty || 'medium';

  if (!VALID_TYPES.has(type)) {
    return { error: 'Question type must be either mcq or text.' };
  }
  if (!VALID_CATEGORIES.has(category)) {
    return { error: 'Category must be either technical or hr.' };
  }
  if (!VALID_DIFFICULTIES.has(difficulty)) {
    return { error: 'Difficulty must be easy, medium, or hard.' };
  }

  const questionText =
    body.questionText !== undefined
      ? String(body.questionText).trim()
      : existing?.questionText || '';

  if (questionText.length < 8) {
    return { error: 'Question text must be at least 8 characters long.' };
  }

  const topicId = body.topic || existing?.topic?.toString();
  if (!isValidObjectId(topicId)) {
    return { error: 'A valid topic is required.' };
  }

  const topicDoc = await Topic.findById(topicId).lean();
  if (!topicDoc) {
    return { error: 'Selected topic was not found.', status: 404 };
  }

  const subjectId = body.subject || topicDoc.subject.toString();
  if (subjectId !== topicDoc.subject.toString()) {
    return { error: 'Selected topic does not belong to the selected subject.' };
  }

  const streamId = body.stream || topicDoc.stream.toString();
  if (streamId !== topicDoc.stream.toString()) {
    return { error: 'Selected topic does not belong to the selected stream.' };
  }

  let options = [];
  let correctAnswer = '';
  let referenceAnswer =
    body.referenceAnswer !== undefined
      ? String(body.referenceAnswer).trim()
      : existing?.referenceAnswer || '';

  if (type === 'mcq') {
    const rawOptions =
      body.options !== undefined ? body.options : existing?.options || [];
    options = Array.isArray(rawOptions)
      ? rawOptions.map((o) => String(o).trim()).filter(Boolean)
      : [];

    if (options.length < 2 || options.length > 6) {
      return { error: 'MCQ questions must provide between 2 and 6 non-empty options.' };
    }

    if (new Set(options).size !== options.length) {
      return { error: 'MCQ options must all be distinct.' };
    }

    referenceAnswer = '';

    correctAnswer =
      body.correctAnswer !== undefined
        ? String(body.correctAnswer).trim()
        : existing?.correctAnswer || '';

    if (!correctAnswer || !options.includes(correctAnswer)) {
      return { error: 'Correct answer must exactly match one of the MCQ options.' };
    }
  } else {
    if (referenceAnswer.length < 5) {
      return {
        error: 'Text-based questions must include a reference answer (at least 5 characters).',
      };
    }
  }

  const marks =
    body.marks !== undefined
      ? Number(body.marks)
      : existing?.marks || (type === 'text' ? 5 : 1);

  if (typeof body.marks === 'boolean' || !Number.isFinite(marks) || marks < 1 || marks > 100) {
    return { error: 'Marks must be a number between 1 and 100.' };
  }

  const isActive =
    body.isActive !== undefined
      ? parseBooleanInput(body.isActive, existing ? existing.isActive : true)
      : existing
      ? existing.isActive
      : true;

  return {
    data: {
      type,
      category,
      difficulty,
      stream: topicDoc.stream,
      subject: topicDoc.subject,
      topic: topicDoc._id,
      questionText,
      options,
      correctAnswer,
      referenceAnswer,
      marks,
      isActive,
    },
  };
};

/**
 * GET /api/admin/questions
 */
const getAdminQuestions = async (req, res, next) => {
  try {
    const {
      stream,
      subject,
      topic,
      type,
      category,
      difficulty,
      isActive,
      search = '',
    } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 20, 100);

    const filter = {};
    for (const [key, val] of [
      ['stream', stream],
      ['subject', subject],
      ['topic', topic],
    ]) {
      if (val) {
        if (!isValidObjectId(val)) {
          return res.status(400).json({ success: false, message: `Invalid ${key} filter.` });
        }
        filter[key] = val;
      }
    }

    if (type && VALID_TYPES.has(type)) filter.type = type;
    if (category && VALID_CATEGORIES.has(category)) filter.category = category;
    if (difficulty && VALID_DIFFICULTIES.has(difficulty)) {
      filter.difficulty = difficulty;
    }

    const activeFilter = parseActiveFilter(isActive);
    if (activeFilter !== undefined) filter.isActive = activeFilter;

    const searchText = asTrimmedString(search);
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ questionText: regex }, { referenceAnswer: regex }];
    }

    const [items, total] = await Promise.all([
      Question.find(filter)
        .populate('stream', 'name')
        .populate('subject', 'name')
        .populate('topic', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Question.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/questions
 */
const createQuestion = async (req, res, next) => {
  try {
    const result = await validateQuestionPayload(req.body);
    if (result.error) {
      return res.status(result.status || 400).json({
        success: false,
        message: result.error,
      });
    }

    const duplicate = await Question.findOne({
      subject: result.data.subject,
      topic: result.data.topic,
      questionText: result.data.questionText,
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'An identical question already exists for this subject and topic.',
      });
    }

    const question = await Question.create(result.data);
    const populated = await Question.findById(question._id)
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name')
      .lean();

    return res.status(201).json({
      success: true,
      message: 'Question created successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'An identical question already exists for this subject and topic.')) return;
    next(error);
  }
};

/**
 * PUT /api/admin/questions/:id
 */
const updateQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid question ID.' });
    }

    const existing = await Question.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Question not found.' });
    }

    const result = await validateQuestionPayload(req.body, existing);
    if (result.error) {
      return res.status(result.status || 400).json({
        success: false,
        message: result.error,
      });
    }

    const duplicate = await Question.findOne({
      _id: { $ne: id },
      subject: result.data.subject,
      topic: result.data.topic,
      questionText: result.data.questionText,
    });
    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'Another identical question already exists for this subject and topic.',
      });
    }

    Object.assign(existing, result.data);
    await existing.save();

    const populated = await Question.findById(existing._id)
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name')
      .lean();

    return res.status(200).json({
      success: true,
      message: 'Question updated successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'Another identical question already exists for this subject and topic.')) return;
    next(error);
  }
};

/**
 * PATCH /api/admin/questions/:id/status
 */
const toggleQuestionStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid question ID.' });
    }

    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found.' });
    }

    const body = req.body || {};
    question.isActive =
      body.isActive !== undefined
        ? parseBooleanInput(body.isActive, question.isActive)
        : !question.isActive;
    await question.save();

    return res.status(200).json({
      success: true,
      message: `Question ${question.isActive ? 'activated' : 'deactivated'}.`,
      item: question,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/questions/:id
 */
const deleteQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid question ID.' });
    }

    const deleted = await Question.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Question not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Question deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/catalog/questions
 * Read-only active questions for authenticated students based on preparation selection.
 * Excludes correctAnswer and referenceAnswer so practice answers are not leaked in Phase 3.
 */
const getCatalogQuestions = async (req, res, next) => {
  try {
    const { stream, subject, topic, category, difficulty, mode, type } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 20, 50);

    const filter = { isActive: true };

    for (const [key, val] of [
      ['stream', stream],
      ['subject', subject],
      ['topic', topic],
    ]) {
      if (val) {
        if (!isValidObjectId(val)) {
          return res.status(400).json({ success: false, message: `Invalid ${key} ID.` });
        }
        filter[key] = val;
      }
    }

    // Ensure only questions belonging to active streams/subjects/topics are returned
    const [activeStreams, activeSubjects, activeTopics] = await Promise.all([
      Stream.find({ isActive: true }).distinct('_id'),
      Subject.find({ isActive: true }).distinct('_id'),
      Topic.find({ isActive: true }).distinct('_id'),
    ]);

    filter.$and = [
      { stream: { $in: activeStreams } },
      { subject: { $in: activeSubjects } },
      { topic: { $in: activeTopics } },
    ];

    if (category && VALID_CATEGORIES.has(category)) {
      filter.category = category;
    }
    if (difficulty && VALID_DIFFICULTIES.has(difficulty)) {
      filter.difficulty = difficulty;
    }

    const requestedMode = asTrimmedString(mode || type).toLowerCase();
    if (VALID_TYPES.has(requestedMode)) {
      filter.type = requestedMode;
    }

    const [items, total] = await Promise.all([
      Question.find(filter)
        .select('-correctAnswer -referenceAnswer')
        .populate('stream', 'name')
        .populate('subject', 'name')
        .populate('topic', 'name')
        .sort({ createdAt: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Question.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/catalog/options
 * Returns supported preparation categories, difficulties, and interview modes.
 */
const getCatalogOptions = async (req, res) => {
  return res.status(200).json({
    success: true,
    options: {
      categories: [
        { value: 'technical', label: 'Technical / Subject' },
        { value: 'hr', label: 'HR / Behavioral' },
      ],
      difficulties: [
        { value: 'easy', label: 'Easy' },
        { value: 'medium', label: 'Medium' },
        { value: 'hard', label: 'Hard' },
      ],
      interviewModes: [
        { value: 'mcq', label: 'MCQ Practice' },
        { value: 'text', label: 'Text-Based Interview' },
        { value: 'mixed', label: 'Mixed (MCQ + Text)' },
      ],
    },
  });
};

module.exports = {
  getAdminQuestions,
  createQuestion,
  updateQuestion,
  toggleQuestionStatus,
  deleteQuestion,
  getCatalogQuestions,
  getCatalogOptions,
};
