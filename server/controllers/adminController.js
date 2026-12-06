const User = require('../models/User');
const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');

/**
 * GET /api/admin/summary
 * Admin-only endpoint returning account and content bank statistics.
 */
const getAdminSummary = async (req, res, next) => {
  try {
    const [
      totalUsers,
      studentCount,
      adminCount,
      streamCount,
      activeStreamCount,
      subjectCount,
      activeSubjectCount,
      topicCount,
      activeTopicCount,
      questionCount,
      activeQuestionCount,
      mcqCount,
      textCount,
      difficultyAgg,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'admin' }),
      Stream.countDocuments(),
      Stream.countDocuments({ isActive: true }),
      Subject.countDocuments(),
      Subject.countDocuments({ isActive: true }),
      Topic.countDocuments(),
      Topic.countDocuments({ isActive: true }),
      Question.countDocuments(),
      Question.countDocuments({ isActive: true }),
      Question.countDocuments({ type: 'mcq' }),
      Question.countDocuments({ type: 'text' }),
      Question.aggregate([
        { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      ]),
    ]);

    const difficultyBreakdown = { easy: 0, medium: 0, hard: 0 };
    for (const item of difficultyAgg) {
      if (item._id && Object.hasOwn(difficultyBreakdown, item._id)) {
        difficultyBreakdown[item._id] = item.count;
      }
    }

    return res.status(200).json({
      success: true,
      summary: {
        totalUsers,
        studentCount,
        adminCount,
        streamCount,
        activeStreamCount,
        subjectCount,
        activeSubjectCount,
        topicCount,
        activeTopicCount,
        questionCount,
        activeQuestionCount,
        mcqCount,
        textCount,
        difficultyBreakdown,
      },
      admin: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminSummary,
};
