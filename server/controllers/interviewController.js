const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const Interview = require('../models/Interview');
const Resume = require('../models/Resume');
const { isValidObjectId, escapeRegex, parsePagination, asTrimmedString } = require('../utils/queryHelpers');
const { countWords, evaluateInterviewAttempt } = require('../utils/evaluator');
const {
  ResumeExtractionError,
  extractAndAnalyzeResume,
} = require('../utils/resumeExtractor');
const { selectResumeInterviewQuestions } = require('../utils/resumeMatcher');

const VALID_INTERVIEW_TYPES = new Set(['subject', 'resume']);
const VALID_CATEGORIES = new Set(['technical', 'hr', 'mixed']);
const VALID_RESUME_CATEGORIES = new Set(['technical', 'hr', 'mixed']);
const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard', 'mixed']);
const VALID_MODES = new Set(['mcq', 'text']);
const VALID_COUNTS = new Set([5, 10, 15]);
const TIMER_GRACE_MS = 5000;

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const pickStratifiedByDifficulty = (items, count) => {
  if (items.length <= count) return shuffleArray(items);
  const byDiff = {
    easy: shuffleArray(items.filter((q) => q.difficulty === 'easy')),
    medium: shuffleArray(items.filter((q) => q.difficulty === 'medium')),
    hard: shuffleArray(items.filter((q) => q.difficulty === 'hard')),
  };
  const targets = {
    easy: Math.round(count * 0.35),
    medium: Math.round(count * 0.4),
  };
  targets.hard = Math.max(0, count - targets.easy - targets.medium);

  const picked = [
    ...byDiff.easy.slice(0, targets.easy),
    ...byDiff.medium.slice(0, targets.medium),
    ...byDiff.hard.slice(0, targets.hard),
  ];
  const usedIds = new Set(picked.map((q) => q._id.toString()));

  for (const candidate of shuffleArray(items)) {
    if (picked.length >= count) break;
    const qid = candidate._id.toString();
    if (!usedIds.has(qid)) {
      picked.push(candidate);
      usedIds.add(qid);
    }
  }
  return shuffleArray(picked).slice(0, count);
};

/**
 * Selects exactly `count` questions from the strict matching pool, balancing
 * Technical/HR (~70/30 when mixed) and Easy/Medium/Hard when difficulty is mixed.
 */
const selectSubjectInterviewQuestions = (matchingQuestions, count, { category, difficulty }) => {
  const pickPool = (pool, target) =>
    difficulty === 'mixed'
      ? pickStratifiedByDifficulty(pool, target)
      : shuffleArray(pool).slice(0, target);

  if (category !== 'mixed') {
    return pickPool(matchingQuestions, count);
  }

  const techPool = matchingQuestions.filter((q) => q.category === 'technical');
  const hrPool = matchingQuestions.filter((q) => q.category === 'hr');
  const targetHr = hrPool.length > 0 ? Math.max(1, Math.round(count * 0.3)) : 0;
  const targetTech = Math.min(techPool.length, count - targetHr);

  const picked = [
    ...pickPool(techPool, targetTech),
    ...pickPool(hrPool, targetHr),
  ];
  const usedIds = new Set(picked.map((q) => q._id.toString()));

  const remainderPool = matchingQuestions.filter((q) => !usedIds.has(q._id.toString()));
  if (picked.length < count && remainderPool.length > 0) {
    picked.push(...pickPool(remainderPool, count - picked.length));
  }

  return shuffleArray(picked).slice(0, count);
};

/**
 * Computes strictly-scoped, explicitly disclosed fallback suggestions when a
 * strict filter has fewer questions than requested (never mixing unrelated streams/modes).
 */
const computeSubjectFallbackSuggestions = async (baseFilter, scopeIds, meta, requestedCount, currentCount) => {
  const { activeSubjects, activeTopics } = scopeIds;
  const { subjectDoc, topicDoc, category, difficulty } = meta;
  const candidates = [];

  if (topicDoc && subjectDoc) {
    candidates.push({
      label: 'Include All Topics in Subject',
      patch: { topic: '' },
      filter: { ...baseFilter, topic: { $in: activeTopics } },
    });
  }
  if (difficulty !== 'mixed') {
    const f = { ...baseFilter };
    delete f.difficulty;
    candidates.push({
      label: 'Switch Difficulty to Mixed',
      patch: { difficulty: 'mixed' },
      filter: f,
    });
  }
  if (category !== 'mixed') {
    candidates.push({
      label: 'Switch Category to Mixed',
      patch: { category: 'mixed' },
      filter: { ...baseFilter, category: { $in: ['technical', 'hr'] } },
    });
  }
  if (difficulty !== 'mixed' && category !== 'mixed') {
    const f = { ...baseFilter, category: { $in: ['technical', 'hr'] } };
    delete f.difficulty;
    candidates.push({
      label: 'Use Mixed Category & Mixed Difficulty',
      patch: { category: 'mixed', difficulty: 'mixed' },
      filter: f,
    });
  }
  if (subjectDoc) {
    candidates.push({
      label: 'Use All Subjects in Stream',
      patch: { subject: 'all', topic: '' },
      filter: { ...baseFilter, subject: { $in: activeSubjects }, topic: { $in: activeTopics } },
    });
  }

  const counts = await Promise.all(candidates.map((c) => Question.countDocuments(c.filter)));
  const valid = candidates
    .map((c, idx) => ({ label: c.label, patch: c.patch, availableCount: counts[idx] }))
    .filter((c) => c.availableCount >= requestedCount);

  if (valid.length === 0 && currentCount >= 5) {
    const bestTier = currentCount >= 10 ? 10 : 5;
    if (bestTier < requestedCount) {
      valid.push({
        label: `Switch to ${bestTier} Questions`,
        patch: { questionCount: bestTier },
        availableCount: currentCount,
      });
    }
  }

  return valid.slice(0, 3);
};

/**
 * Strips sensitive answer keys (correctAnswer, referenceAnswer) before sending
 * active interview questions to the client.
 */
const serializeActiveInterview = (interview) => {
  const now = Date.now();
  const remainingSeconds = Math.max(
    0,
    Math.ceil((new Date(interview.expiresAt).getTime() - now) / 1000)
  );

  return {
    id: interview._id,
    status: interview.status,
    interviewType: interview.interviewType || 'subject',
    resumeName: interview.resumeName || '',
    resumeAnalysis: interview.resumeAnalysis || null,
    stream: interview.stream,
    subject: interview.subject,
    topic: interview.topic,
    category: interview.category,
    difficulty: interview.difficulty,
    mode: interview.mode,
    totalQuestions: interview.totalQuestions,
    totalMarks: interview.totalMarks,
    durationSeconds: interview.durationSeconds,
    remainingSeconds,
    startedAt: interview.startedAt,
    expiresAt: interview.expiresAt,
    questions: (interview.questions || []).map((q) => ({
      question: q.question,
      order: q.order,
      type: q.type,
      category: q.category,
      difficulty: q.difficulty,
      topicName: q.topicName,
      questionText: q.questionText,
      options: q.type === 'mcq' ? q.options : [],
      marks: q.marks,
      matchType: q.matchType || 'subject',
      matchedSkills: q.matchedSkills || [],
    })),
    answers: (interview.answers || []).map((a) => ({
      question: a.question,
      selectedOption: a.selectedOption || '',
      textAnswer: a.textAnswer || '',
      wordCount: a.wordCount || 0,
    })),
  };
};

const finalizeInterview = async (interview, forcedNow = null) => {
  const completedAt = forcedNow || new Date();
  const evaluation = evaluateInterviewAttempt(interview);

  const elapsedSeconds = Math.round(
    (completedAt.getTime() - new Date(interview.startedAt).getTime()) / 1000
  );
  const timeTakenSeconds = Math.min(
    interview.durationSeconds,
    Math.max(1, elapsedSeconds)
  );

  const updated = await Interview.findOneAndUpdate(
    { _id: interview._id, status: 'in_progress' },
    {
      $set: {
        answers: evaluation.answers,
        obtainedMarks: evaluation.obtainedMarks,
        totalMarks: evaluation.totalMarks,
        percentage: evaluation.percentage,
        correctCount: evaluation.correctCount,
        incorrectCount: evaluation.incorrectCount,
        unansweredCount: evaluation.unansweredCount,
        overallFeedback: evaluation.overallFeedback,
        areasToImprove: evaluation.areasToImprove,
        timeTakenSeconds,
        status: 'completed',
        completedAt,
      },
    },
    { returnDocument: 'after' }
  );

  if (!updated) {
    return null;
  }

  Object.assign(interview, {
    answers: updated.answers,
    obtainedMarks: updated.obtainedMarks,
    totalMarks: updated.totalMarks,
    percentage: updated.percentage,
    correctCount: updated.correctCount,
    incorrectCount: updated.incorrectCount,
    unansweredCount: updated.unansweredCount,
    overallFeedback: updated.overallFeedback,
    areasToImprove: updated.areasToImprove,
    timeTakenSeconds: updated.timeTakenSeconds,
    status: updated.status,
    completedAt: updated.completedAt,
  });

  return updated;
};

const validateAndBuildQuestionFilter = async (input) => {
  const { stream, subject, topic, category, difficulty, mode } = input;

  if (!stream || !isValidObjectId(stream)) {
    return { error: 'Please select a valid stream.' };
  }

  const streamDoc = await Stream.findOne({ _id: stream, isActive: true }).lean();
  if (!streamDoc) {
    return { error: 'Selected stream was not found or is inactive.', status: 404 };
  }

  let subjectDoc = null;
  if (subject && subject !== 'all') {
    if (!isValidObjectId(subject)) {
      return { error: 'Invalid subject selection.' };
    }
    subjectDoc = await Subject.findOne({
      _id: subject,
      stream: streamDoc._id,
      isActive: true,
    }).lean();
    if (!subjectDoc) {
      return {
        error: 'Selected subject was not found under this stream or is inactive.',
        status: 404,
      };
    }
  }

  let topicDoc = null;
  if (topic) {
    if (!subjectDoc) {
      return { error: 'Please select a specific subject before filtering by topic.' };
    }
    if (!isValidObjectId(topic)) {
      return { error: 'Invalid topic selection.' };
    }
    topicDoc = await Topic.findOne({
      _id: topic,
      subject: subjectDoc._id,
      isActive: true,
    }).lean();
    if (!topicDoc) {
      return {
        error: 'Selected topic was not found under this subject or is inactive.',
        status: 404,
      };
    }
  }

  const normalizedCategory = String(category || '').toLowerCase();
  if (!VALID_CATEGORIES.has(normalizedCategory)) {
    return { error: 'Category must be technical, hr, or mixed.' };
  }

  const normalizedDifficulty = String(difficulty || '').toLowerCase();
  if (!VALID_DIFFICULTIES.has(normalizedDifficulty)) {
    return { error: 'Difficulty must be easy, medium, hard, or mixed.' };
  }

  const normalizedMode = String(mode || '').toLowerCase();
  if (!VALID_MODES.has(normalizedMode)) {
    return { error: 'Interview mode must be either mcq or text.' };
  }

  const [activeSubjects, activeTopics] = await Promise.all([
    Subject.find({ stream: streamDoc._id, isActive: true }).distinct('_id'),
    Topic.find({ stream: streamDoc._id, isActive: true }).distinct('_id'),
  ]);

  const filter = {
    isActive: true,
    stream: streamDoc._id,
    subject: subjectDoc ? subjectDoc._id : { $in: activeSubjects },
    topic: topicDoc ? topicDoc._id : { $in: activeTopics },
    category:
      normalizedCategory === 'mixed'
        ? { $in: ['technical', 'hr'] }
        : normalizedCategory,
    type: normalizedMode,
  };

  if (normalizedDifficulty !== 'mixed') {
    filter.difficulty = normalizedDifficulty;
  }

  return {
    filter,
    scopeIds: { activeSubjects, activeTopics },
    meta: {
      streamDoc,
      subjectDoc,
      topicDoc,
      category: normalizedCategory,
      difficulty: normalizedDifficulty,
      mode: normalizedMode,
    },
  };
};

/**
 * Validates and extracts a student-owned resume for Resume-Based interviews.
 */
const validateAndExtractStudentResume = async (input, userId) => {
  const { resumeId, category, difficulty, mode } = input;

  if (!resumeId || !isValidObjectId(resumeId)) {
    return { error: 'Please select a valid uploaded resume.', status: 400 };
  }

  const normalizedCategory = String(category || '').toLowerCase();
  if (!VALID_RESUME_CATEGORIES.has(normalizedCategory)) {
    return { error: 'Category must be technical, hr, or mixed.', status: 400 };
  }

  const normalizedDifficulty = String(difficulty || '').toLowerCase();
  if (!VALID_DIFFICULTIES.has(normalizedDifficulty)) {
    return { error: 'Difficulty must be easy, medium, hard, or mixed.', status: 400 };
  }

  const normalizedMode = String(mode || '').toLowerCase();
  if (!VALID_MODES.has(normalizedMode)) {
    return { error: 'Interview mode must be either mcq or text.', status: 400 };
  }

  const resume = await Resume.findById(resumeId).lean();
  if (!resume) {
    return { error: 'Selected resume was not found.', status: 404 };
  }

  if (resume.student.toString() !== userId.toString()) {
    return {
      error: 'Access denied. You can only start interviews using your own resume.',
      status: 403,
    };
  }

  try {
    const resumeProfile =
      resume.extractionStatus === 'ready' &&
      resume.extractedSummary &&
      Array.isArray(resume.extractedSummary.detectedSkills)
        ? resume.extractedSummary
        : await extractAndAnalyzeResume(resume);
    return {
      resume,
      resumeProfile,
      meta: {
        category: normalizedCategory,
        difficulty: normalizedDifficulty,
        mode: normalizedMode,
      },
    };
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      return {
        error: error.message,
        code: error.code,
        status: error.statusCode || 422,
      };
    }
    throw error;
  }
};

/**
 * GET /api/interviews/availability
 * Validates active question count for either Subject-Based or Resume-Based setup.
 */
const checkAvailability = async (req, res, next) => {
  try {
    const interviewType = String(req.query.interviewType || 'subject').toLowerCase();
    if (!VALID_INTERVIEW_TYPES.has(interviewType)) {
      return res.status(400).json({
        success: false,
        message: 'Interview type must be subject or resume.',
      });
    }

    if (interviewType === 'resume') {
      const validated = await validateAndExtractStudentResume(
        req.query,
        req.user._id
      );
      if (validated.error) {
        return res.status(validated.status || 400).json({
          success: false,
          code: validated.code,
          message: validated.error,
        });
      }

      const previewCount = VALID_COUNTS.has(Number(req.query.questionCount))
        ? Number(req.query.questionCount)
        : 5;

      const selection = await selectResumeInterviewQuestions({
        resumeProfile: validated.resumeProfile,
        category: validated.meta.category,
        difficulty: validated.meta.difficulty,
        mode: validated.meta.mode,
        questionCount: previewCount,
      });

      return res.status(200).json({
        success: true,
        interviewType: 'resume',
        availableCount: selection.totalAvailable,
        matchedAvailableCount: selection.totalMatchedAvailable,
        previewMatchedCount: selection.matchedCount,
        previewFallbackCount: selection.fallbackCount,
        detectedSkills: validated.resumeProfile.detectedSkills,
        sectionsFound: validated.resumeProfile.sectionsFound,
        supportsCounts: {
          5: selection.totalAvailable >= 5,
          10: selection.totalAvailable >= 10,
          15: selection.totalAvailable >= 15,
        },
      });
    }

    const validated = await validateAndBuildQuestionFilter(req.query);
    if (validated.error) {
      return res.status(validated.status || 400).json({
        success: false,
        message: validated.error,
      });
    }

    const availableCount = await Question.countDocuments(validated.filter);
    const requestedCount = VALID_COUNTS.has(Number(req.query.questionCount))
      ? Number(req.query.questionCount)
      : 5;

    const suggestions =
      availableCount < requestedCount
        ? await computeSubjectFallbackSuggestions(
            validated.filter,
            validated.scopeIds,
            validated.meta,
            requestedCount,
            availableCount
          )
        : [];

    return res.status(200).json({
      success: true,
      interviewType: 'subject',
      availableCount,
      supportsCounts: {
        5: availableCount >= 5,
        10: availableCount >= 10,
        15: availableCount >= 15,
      },
      suggestions,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/interviews/start
 * Creates a new interview session (Subject-Based or Resume-Based) with server-selected questions.
 */
const startInterview = async (req, res, next) => {
  try {
    const body = req.body || {};
    const questionCount = Number(body.questionCount);
    if (!VALID_COUNTS.has(questionCount)) {
      return res.status(400).json({
        success: false,
        message: 'Number of questions must be 5, 10, or 15.',
      });
    }

    const interviewType = String(body.interviewType || 'subject').toLowerCase();
    if (!VALID_INTERVIEW_TYPES.has(interviewType)) {
      return res.status(400).json({
        success: false,
        message: 'Interview type must be subject or resume.',
      });
    }

    if (interviewType === 'resume') {
      const validated = await validateAndExtractStudentResume(
        req.body,
        req.user._id
      );
      if (validated.error) {
        return res.status(validated.status || 400).json({
          success: false,
          code: validated.code,
          message: validated.error,
        });
      }

      const selection = await selectResumeInterviewQuestions({
        resumeProfile: validated.resumeProfile,
        category: validated.meta.category,
        difficulty: validated.meta.difficulty,
        mode: validated.meta.mode,
        questionCount,
      });

      if (selection.totalAvailable < questionCount || selection.selected.length < questionCount) {
        return res.status(400).json({
          success: false,
          message: `Insufficient active questions available for this configuration. Found ${selection.totalAvailable} matching question${
            selection.totalAvailable === 1 ? '' : 's'
          }, but ${questionCount} requested. Try lowering question count or selecting Mixed difficulty/category.`,
        });
      }

      const selectedEntries = selection.selected;
      const totalMarks = selectedEntries.reduce(
        (sum, entry) => sum + (Number(entry.question.marks) || 1),
        0
      );

      const secondsPerQuestion = validated.meta.mode === 'mcq' ? 60 : 180;
      const durationSeconds = questionCount * secondsPerQuestion;
      const startedAt = new Date();
      const expiresAt = new Date(startedAt.getTime() + durationSeconds * 1000);

      const questionSnapshots = selectedEntries.map((entry, idx) => {
        const q = entry.question;
        return {
          question: q._id,
          order: idx + 1,
          type: q.type,
          category: q.category,
          difficulty: q.difficulty,
          topicName: q.topic?.name || q.subject?.name || '',
          questionText: q.questionText,
          options: q.type === 'mcq' ? q.options : [],
          marks: Number(q.marks) || (q.type === 'text' ? 5 : 1),
          correctAnswer: q.type === 'mcq' ? q.correctAnswer : '',
          referenceAnswer: q.type === 'text' ? q.referenceAnswer : '',
          matchType: entry.matchType,
          matchedSkills: entry.matchedSkills,
        };
      });

      const initialAnswers = selectedEntries.map((entry) => ({
        question: entry.question._id,
        selectedOption: '',
        textAnswer: '',
        wordCount: 0,
        maxMarks:
          Number(entry.question.marks) || (entry.question.type === 'text' ? 5 : 1),
      }));

      const interview = await Interview.create({
        student: req.user._id,
        interviewType: 'resume',
        resume: validated.resume._id,
        resumeName: validated.resume.originalName,
        resumeAnalysis: {
          extractedSkills: validated.resumeProfile.detectedSkills.slice(0, 25),
          sectionsFound: validated.resumeProfile.sectionsFound,
          matchedQuestionCount: selection.matchedCount,
          fallbackQuestionCount: selection.fallbackCount,
          extractorMethod: 'rule-based-v1',
        },
        stream: null,
        subject: null,
        topic: null,
        category: validated.meta.category,
        difficulty: validated.meta.difficulty,
        mode: validated.meta.mode,
        requestedCount: questionCount,
        totalQuestions: selectedEntries.length,
        durationSeconds,
        questions: questionSnapshots,
        answers: initialAnswers,
        totalMarks,
        status: 'in_progress',
        startedAt,
        expiresAt,
      });

      return res.status(201).json({
        success: true,
        message: 'Resume-based interview session started.',
        interview: serializeActiveInterview(interview.toObject()),
      });
    }

    const validated = await validateAndBuildQuestionFilter(req.body);
    if (validated.error) {
      return res.status(validated.status || 400).json({
        success: false,
        message: validated.error,
      });
    }

    const matchingQuestions = await Question.find(validated.filter)
      .populate('topic', 'name')
      .lean();

    if (matchingQuestions.length < questionCount) {
      return res.status(400).json({
        success: false,
        message: `Insufficient questions available. Found ${matchingQuestions.length} matching question${
          matchingQuestions.length === 1 ? '' : 's'
        }, but ${questionCount} requested. Try lowering question count, selecting Mixed difficulty/category, or choosing All Subjects in Stream.`,
      });
    }

    const selected = selectSubjectInterviewQuestions(matchingQuestions, questionCount, {
      category: validated.meta.category,
      difficulty: validated.meta.difficulty,
    });
    const totalMarks = selected.reduce(
      (sum, q) => sum + (Number(q.marks) || 1),
      0
    );

    // 1 minute per MCQ, 3 minutes per Text question
    const secondsPerQuestion = validated.meta.mode === 'mcq' ? 60 : 180;
    const durationSeconds = questionCount * secondsPerQuestion;
    const startedAt = new Date();
    const expiresAt = new Date(startedAt.getTime() + durationSeconds * 1000);

    const questionSnapshots = selected.map((q, idx) => ({
      question: q._id,
      order: idx + 1,
      type: q.type,
      category: q.category,
      difficulty: q.difficulty,
      topicName: q.topic?.name || '',
      questionText: q.questionText,
      options: q.type === 'mcq' ? q.options : [],
      marks: Number(q.marks) || (q.type === 'text' ? 5 : 1),
      correctAnswer: q.type === 'mcq' ? q.correctAnswer : '',
      referenceAnswer: q.type === 'text' ? q.referenceAnswer : '',
      matchType: 'subject',
      matchedSkills: [],
    }));

    const initialAnswers = selected.map((q) => ({
      question: q._id,
      selectedOption: '',
      textAnswer: '',
      wordCount: 0,
      maxMarks: Number(q.marks) || (q.type === 'text' ? 5 : 1),
    }));

    const interview = await Interview.create({
      student: req.user._id,
      interviewType: 'subject',
      stream: validated.meta.streamDoc._id,
      subject: validated.meta.subjectDoc?._id || null,
      topic: validated.meta.topicDoc?._id || null,
      category: validated.meta.category,
      difficulty: validated.meta.difficulty,
      mode: validated.meta.mode,
      requestedCount: questionCount,
      totalQuestions: selected.length,
      durationSeconds,
      questions: questionSnapshots,
      answers: initialAnswers,
      totalMarks,
      status: 'in_progress',
      startedAt,
      expiresAt,
    });

    const populated = await Interview.findById(interview._id)
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name')
      .lean();

    return res.status(201).json({
      success: true,
      message: 'Interview session started.',
      interview: serializeActiveInterview(populated),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/interviews/history
 * Returns paginated, filterable, sortable interview attempts belonging strictly to req.user.
 */
const getInterviewHistory = async (req, res, next) => {
  try {
    const {
      interviewType,
      stream,
      subject,
      difficulty,
      mode,
      category,
      status,
      search = '',
      sortBy = 'date',
      sortOrder = 'desc',
    } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 10, 50);

    const filter = { student: req.user._id };

    if (interviewType && VALID_INTERVIEW_TYPES.has(interviewType)) {
      if (interviewType === 'subject') {
        filter.interviewType = { $ne: 'resume' };
      } else {
        filter.interviewType = 'resume';
      }
    }
    if (stream && isValidObjectId(stream)) {
      filter.stream = stream;
    }
    if (subject) {
      if (subject === 'all') {
        filter.subject = null;
      } else if (isValidObjectId(subject)) {
        filter.subject = subject;
      }
    }
    if (difficulty && VALID_DIFFICULTIES.has(difficulty)) {
      filter.difficulty = difficulty;
    }
    if (mode && VALID_MODES.has(mode)) {
      filter.mode = mode;
    }
    if (category && VALID_RESUME_CATEGORIES.has(category)) {
      filter.category = category;
    }
    if (status === 'in_progress' || status === 'completed') {
      filter.status = status;
    }

    const searchText = asTrimmedString(search);
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      const [matchingStreams, matchingSubjects, matchingTopics] =
        await Promise.all([
          Stream.find({ name: regex }).distinct('_id'),
          Subject.find({ name: regex }).distinct('_id'),
          Topic.find({ name: regex }).distinct('_id'),
        ]);

      filter.$or = [
        { resumeName: regex },
        { stream: { $in: matchingStreams } },
        { subject: { $in: matchingSubjects } },
        { topic: { $in: matchingTopics } },
      ];
    }

    const direction = sortOrder === 'asc' ? 1 : -1;
    const sortSpec =
      sortBy === 'score'
        ? { percentage: direction, createdAt: -1 }
        : { createdAt: direction };

    const [items, total] = await Promise.all([
      Interview.find(filter)
        .select(
          'interviewType resume resumeName resumeAnalysis stream subject topic category difficulty mode totalQuestions obtainedMarks totalMarks percentage correctCount incorrectCount unansweredCount timeTakenSeconds status startedAt completedAt createdAt'
        )
        .populate('stream', 'name')
        .populate('subject', 'name')
        .populate('topic', 'name')
        .sort(sortSpec)
        .skip(skip)
        .limit(limit)
        .lean(),
      Interview.countDocuments(filter),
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
 * GET /api/interviews/:id
 * Fetches active interview session for its owner only.
 * Automatically finalizes expired in-progress sessions.
 */
const getActiveInterview = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid interview ID.' });
    }

    const interview = await Interview.findById(id)
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name');

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found.' });
    }

    if (interview.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only access your own interview sessions.',
      });
    }

    if (interview.status === 'completed') {
      return res.status(200).json({
        success: true,
        interview: {
          id: interview._id,
          status: 'completed',
          mode: interview.mode,
        },
      });
    }

    if (Date.now() >= new Date(interview.expiresAt).getTime()) {
      await finalizeInterview(interview, interview.expiresAt);
      return res.status(200).json({
        success: true,
        interview: {
          id: interview._id,
          status: 'completed',
          mode: interview.mode,
        },
      });
    }

    return res.status(200).json({
      success: true,
      interview: serializeActiveInterview(interview.toObject()),
    });
  } catch (error) {
    next(error);
  }
};

const applyAnswerUpdate = (interview, questionId, rawAnswer) => {
  const qSnap = interview.questions.find(
    (q) => q.question.toString() === String(questionId)
  );
  if (!qSnap) {
    return { error: 'Question does not belong to this interview session.' };
  }

  let ansEntry = interview.answers.find(
    (a) => a.question.toString() === String(questionId)
  );
  if (!ansEntry) {
    interview.answers.push({
      question: qSnap.question,
      selectedOption: '',
      textAnswer: '',
      wordCount: 0,
      maxMarks: qSnap.marks,
    });
    ansEntry = interview.answers[interview.answers.length - 1];
  }

  if (qSnap.type === 'mcq') {
    const selectedOption = String(rawAnswer.selectedOption || '').trim();
    if (selectedOption && !qSnap.options.includes(selectedOption)) {
      return { error: 'Selected option is not valid for this question.' };
    }
    ansEntry.selectedOption = selectedOption;
    ansEntry.updatedAt = new Date();
  } else {
    const textAnswer = String(rawAnswer.textAnswer || '').slice(0, 5000);
    ansEntry.textAnswer = textAnswer;
    ansEntry.wordCount = countWords(textAnswer);
    ansEntry.updatedAt = new Date();
  }

  return { ok: true };
};

/**
 * PATCH /api/interviews/:id/answers
 * Persists a single question answer while the interview is in progress.
 */
const saveInterviewAnswer = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid interview ID.' });
    }

    const interview = await Interview.findById(id);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found.' });
    }

    if (interview.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You cannot modify another student’s interview.',
      });
    }

    if (interview.status === 'completed') {
      return res.status(409).json({
        success: false,
        message: 'This interview has already been completed.',
      });
    }

    if (Date.now() > new Date(interview.expiresAt).getTime() + TIMER_GRACE_MS) {
      await finalizeInterview(interview, interview.expiresAt);
      return res.status(409).json({
        success: false,
        message: 'Time expired. This interview has been automatically submitted.',
      });
    }

    const body = req.body || {};
    const { questionId, selectedOption, textAnswer } = body;
    if (!questionId || !isValidObjectId(questionId)) {
      return res.status(400).json({ success: false, message: 'Valid questionId is required.' });
    }

    const applied = applyAnswerUpdate(interview, questionId, {
      selectedOption,
      textAnswer,
    });
    if (applied.error) {
      return res.status(400).json({ success: false, message: applied.error });
    }

    const updatedAns = interview.answers.find(
      (a) => a.question.toString() === String(questionId)
    );

    const atomicResult = await Interview.findOneAndUpdate(
      {
        _id: id,
        student: req.user._id,
        status: 'in_progress',
        'answers.question': updatedAns.question,
      },
      {
        $set: {
          'answers.$.selectedOption': updatedAns.selectedOption || '',
          'answers.$.textAnswer': updatedAns.textAnswer || '',
          'answers.$.wordCount': updatedAns.wordCount || 0,
          'answers.$.updatedAt': updatedAns.updatedAt || new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    if (!atomicResult) {
      const currentDoc = await Interview.findById(id).select('status').lean();
      if (currentDoc?.status === 'completed') {
        return res.status(409).json({
          success: false,
          message: 'This interview has already been completed.',
        });
      }
      await interview.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Answer saved.',
      questionId,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/interviews/:id/submit
 * Finalizes and evaluates an interview on the backend. Prevents duplicate submissions.
 */
const submitInterview = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid interview ID.' });
    }

    const interview = await Interview.findById(id);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found.' });
    }

    if (interview.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You cannot submit another student’s interview.',
      });
    }

    if (interview.status === 'completed') {
      return res.status(409).json({
        success: false,
        message: 'This interview has already been submitted and evaluated.',
      });
    }

    const body = req.body || {};
    const incomingAnswers = Array.isArray(body.answers) ? body.answers : [];
    const isPastGrace =
      Date.now() > new Date(interview.expiresAt).getTime() + TIMER_GRACE_MS;

    if (isPastGrace && incomingAnswers.length > 0) {
      await finalizeInterview(interview, interview.expiresAt);
      return res.status(409).json({
        success: false,
        message:
          'Time expired. This interview has been automatically submitted with your previously saved answers.',
      });
    }

    for (const item of incomingAnswers) {
      if (!item?.questionId || !isValidObjectId(item.questionId)) {
        return res.status(400).json({
          success: false,
          message: 'All submitted answers must reference a valid questionId.',
        });
      }
      const applied = applyAnswerUpdate(interview, item.questionId, item);
      if (applied.error) {
        return res.status(400).json({ success: false, message: applied.error });
      }
    }

    const completedAt =
      Date.now() > new Date(interview.expiresAt).getTime()
        ? interview.expiresAt
        : new Date();

    const finalized = await finalizeInterview(interview, completedAt);
    if (!finalized) {
      return res.status(409).json({
        success: false,
        message: 'This interview has already been submitted and evaluated.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Interview submitted and evaluated successfully.',
      result: {
        interviewId: interview._id,
        status: interview.status,
        obtainedMarks: interview.obtainedMarks,
        totalMarks: interview.totalMarks,
        percentage: interview.percentage,
        correctCount: interview.correctCount,
        incorrectCount: interview.incorrectCount,
        unansweredCount: interview.unansweredCount,
        timeTakenSeconds: interview.timeTakenSeconds,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/interviews/:id/result
 * Returns complete evaluated result and question-wise review for owner only.
 */
const getInterviewResult = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid interview ID.' });
    }

    const interview = await Interview.findById(id)
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name')
      .lean();

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found.' });
    }

    if (interview.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only view your own interview results.',
      });
    }

    if (interview.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Interview has not been completed yet.',
      });
    }

    const answerMap = new Map(
      (interview.answers || []).map((a) => [a.question.toString(), a])
    );

    const review = (interview.questions || []).map((qSnap) => {
      const ans = answerMap.get(qSnap.question.toString()) || {};
      return {
        order: qSnap.order,
        questionId: qSnap.question,
        type: qSnap.type,
        category: qSnap.category,
        difficulty: qSnap.difficulty,
        topicName: qSnap.topicName,
        questionText: qSnap.questionText,
        options: qSnap.options || [],
        marks: qSnap.marks,
        obtainedMarks: ans.obtainedMarks ?? 0,
        isCorrect: Boolean(ans.isCorrect),
        studentAnswer:
          qSnap.type === 'mcq'
            ? ans.selectedOption || ''
            : ans.textAnswer || '',
        wordCount: ans.wordCount || 0,
        correctAnswer: qSnap.type === 'mcq' ? qSnap.correctAnswer : undefined,
        referenceAnswer: qSnap.type === 'text' ? qSnap.referenceAnswer : undefined,
        feedback: ans.feedback || '',
        evaluationDetails: ans.evaluationDetails || null,
        matchType: qSnap.matchType || 'subject',
        matchedSkills: qSnap.matchedSkills || [],
      };
    });

    return res.status(200).json({
      success: true,
      result: {
        id: interview._id,
        interviewType: interview.interviewType || 'subject',
        resumeName: interview.resumeName || '',
        resumeAnalysis: interview.resumeAnalysis || null,
        stream: interview.stream,
        subject: interview.subject,
        topic: interview.topic,
        category: interview.category,
        difficulty: interview.difficulty,
        mode: interview.mode,
        evaluationMethod:
          interview.mode === 'text'
            ? 'Basic rule-based keyword and relevance evaluation (non-AI)'
            : 'Exact answer comparison',
        totalQuestions: interview.totalQuestions,
        obtainedMarks: interview.obtainedMarks,
        totalMarks: interview.totalMarks,
        percentage: interview.percentage,
        correctCount: interview.correctCount,
        incorrectCount: interview.incorrectCount,
        unansweredCount: interview.unansweredCount,
        timeTakenSeconds: interview.timeTakenSeconds,
        durationSeconds: interview.durationSeconds,
        startedAt: interview.startedAt,
        completedAt: interview.completedAt,
        overallFeedback: interview.overallFeedback,
        areasToImprove: interview.areasToImprove || [],
        review,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  checkAvailability,
  startInterview,
  getInterviewHistory,
  getActiveInterview,
  saveInterviewAnswer,
  submitInterview,
  getInterviewResult,
};
