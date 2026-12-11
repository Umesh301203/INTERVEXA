const crypto = require('crypto');
const path = require('path');
const cloudinaryService = require('../config/cloudinary');
const Interview = require('../models/Interview');
const Resume = require('../models/Resume');
const User = require('../models/User');
const {
  AVATAR_PUBLIC_PREFIX,
  deleteStoredAvatarFile,
  verifyImageMagicBytesFromBuffer,
} = require('../utils/avatarStorage');

const roundOneDecimal = (num) => Math.round(num * 10) / 10;

const sanitizeProfileUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  education: user.education || '',
  stream: user.stream || '',
  course: user.course || '',
  college: user.college || '',
  skills: Array.isArray(user.skills) ? user.skills : [],
  profilePicture: user.profilePicture || '',
  onboardingStatus:
    user.role === 'admin'
      ? 'completed'
      : user.onboardingStatus || 'completed',
  createdAt: user.createdAt,
});

const normalizeSkills = (skillsInput) => {
  if (Array.isArray(skillsInput)) {
    return skillsInput.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof skillsInput === 'string') {
    return skillsInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const getInterviewSubjectLabel = (attempt) => {
  if (attempt.interviewType === 'resume') {
    return attempt.resumeName
      ? `Resume-Based (${attempt.resumeName})`
      : 'Resume-Based Interview';
  }
  if (attempt.subject?.name) return attempt.subject.name;
  if (attempt.stream?.name) return `${attempt.stream.name} (Mixed)`;
  return 'General';
};

/**
 * Builds subject-wise aggregate performance from completed interviews.
 */
const aggregateSubjectPerformance = (completed) => {
  const map = new Map();

  for (const item of completed) {
    const label = getInterviewSubjectLabel(item);
    if (!map.has(label)) {
      map.set(label, {
        subjectName: label,
        attempts: 0,
        sumPercentage: 0,
        bestScore: 0,
        totalMarksEarned: 0,
        totalMarksPossible: 0,
      });
    }
    const bucket = map.get(label);
    const pct = Number(item.percentage) || 0;
    bucket.attempts += 1;
    bucket.sumPercentage += pct;
    bucket.bestScore = Math.max(bucket.bestScore, pct);
    bucket.totalMarksEarned += Number(item.obtainedMarks) || 0;
    bucket.totalMarksPossible += Number(item.totalMarks) || 0;
  }

  return Array.from(map.values())
    .map((b) => ({
      subjectName: b.subjectName,
      attempts: b.attempts,
      averageScore: roundOneDecimal(b.sumPercentage / b.attempts),
      bestScore: roundOneDecimal(b.bestScore),
      totalMarksEarned: roundOneDecimal(b.totalMarksEarned),
      totalMarksPossible: b.totalMarksPossible,
    }))
    .sort((a, b) => b.averageScore - a.averageScore);
};

/**
 * GET /api/student/dashboard
 * Returns real MongoDB dashboard metrics, recent attempts, chart data, and resume status.
 */
const getStudentDashboard = async (req, res, next) => {
  try {
    const [allInterviews, resumes] = await Promise.all([
      Interview.find({ student: req.user._id })
        .select(
          'interviewType resumeName resumeAnalysis stream subject topic category difficulty mode totalQuestions obtainedMarks totalMarks percentage correctCount incorrectCount unansweredCount timeTakenSeconds status startedAt completedAt createdAt'
        )
        .populate('stream', 'name')
        .populate('subject', 'name')
        .populate('topic', 'name')
        .sort({ createdAt: -1 })
        .lean(),
      Resume.find({ student: req.user._id })
        .select('originalName extension sizeBytes isActive createdAt')
        .sort({ isActive: -1, createdAt: -1 })
        .lean(),
    ]);

    const totalInterviews = allInterviews.length;
    const completed = allInterviews.filter((i) => i.status === 'completed');
    const completedInterviews = completed.length;
    const inProgressInterviews = totalInterviews - completedInterviews;

    const averageScore =
      completedInterviews > 0
        ? roundOneDecimal(
            completed.reduce((sum, i) => sum + (Number(i.percentage) || 0), 0) /
              completedInterviews
          )
        : null;

    const bestScore =
      completedInterviews > 0
        ? roundOneDecimal(
            Math.max(...completed.map((i) => Number(i.percentage) || 0))
          )
        : null;

    const mcqCompleted = completed.filter((i) => i.mode === 'mcq');
    const textCompleted = completed.filter((i) => i.mode === 'text');

    const mcqStats = {
      total: allInterviews.filter((i) => i.mode === 'mcq').length,
      completed: mcqCompleted.length,
      averageScore:
        mcqCompleted.length > 0
          ? roundOneDecimal(
              mcqCompleted.reduce(
                (s, i) => s + (Number(i.percentage) || 0),
                0
              ) / mcqCompleted.length
            )
          : null,
      totalCorrect: mcqCompleted.reduce(
        (s, i) => s + (Number(i.correctCount) || 0),
        0
      ),
      totalQuestions: mcqCompleted.reduce(
        (s, i) => s + (Number(i.totalQuestions) || 0),
        0
      ),
    };

    const textStats = {
      total: allInterviews.filter((i) => i.mode === 'text').length,
      completed: textCompleted.length,
      averageScore:
        textCompleted.length > 0
          ? roundOneDecimal(
              textCompleted.reduce(
                (s, i) => s + (Number(i.percentage) || 0),
                0
              ) / textCompleted.length
            )
          : null,
    };

    const recentAttempts = allInterviews.slice(0, 5);

    const chronologicalCompleted = [...completed]
      .sort(
        (a, b) =>
          new Date(a.completedAt || a.createdAt).getTime() -
          new Date(b.completedAt || b.createdAt).getTime()
      )
      .slice(-10);

    const progressTrend = chronologicalCompleted.map((item, index) => ({
      index: index + 1,
      id: item._id,
      date: item.completedAt || item.createdAt,
      percentage: Number(item.percentage) || 0,
      mode: item.mode,
      subjectName: getInterviewSubjectLabel(item),
    }));

    const subjectPerformance = aggregateSubjectPerformance(completed).slice(0, 6);

    const activeResumeDoc = resumes.find((r) => r.isActive) || null;
    const activeResume = activeResumeDoc
      ? {
          id: activeResumeDoc._id,
          originalName: activeResumeDoc.originalName,
          extension: activeResumeDoc.extension,
          sizeBytes: activeResumeDoc.sizeBytes,
          createdAt: activeResumeDoc.createdAt,
        }
      : null;

    // Combine recent interviews and resume uploads into real chronological activity
    const activityEvents = [
      ...allInterviews.slice(0, 6).map((i) => ({
        id: `int-${i._id}`,
        type: i.status === 'completed' ? 'interview_completed' : 'interview_started',
        title:
          i.status === 'completed'
            ? `Completed ${i.interviewType === 'resume' ? 'Resume-Based ' : ''}${i.mode.toUpperCase()} interview (${i.percentage}%)`
            : `Started ${i.interviewType === 'resume' ? 'Resume-Based ' : ''}${i.mode.toUpperCase()} interview (In Progress)`,
        subtitle: `${getInterviewSubjectLabel(i)} • ${i.difficulty}`,
        timestamp: i.completedAt || i.startedAt || i.createdAt,
        link:
          i.status === 'completed'
            ? `/interview/result/${i._id}`
            : `/interview/${i.mode}/${i._id}`,
      })),
      ...resumes.slice(0, 3).map((r) => ({
        id: `res-${r._id}`,
        type: 'resume_uploaded',
        title: `Uploaded resume: ${r.originalName}`,
        subtitle: r.isActive ? 'Currently marked as active' : 'Saved in resume library',
        timestamp: r.createdAt,
        link: '/resume',
      })),
    ]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, 6);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalInterviews,
        completedInterviews,
        inProgressInterviews,
        averageScore,
        bestScore,
        mcqStats,
        textStats,
        recentAttempts,
        progressTrend,
        subjectPerformance,
        resumeCount: resumes.length,
        activeResume,
        recentActivity: activityEvents,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/student/analytics
 * Computes detailed performance analytics strictly from completed interview attempts.
 */
const getStudentAnalytics = async (req, res, next) => {
  try {
    const completed = await Interview.find({
      student: req.user._id,
      status: 'completed',
    })
      .select(
        'interviewType resumeName stream subject topic category difficulty mode totalQuestions obtainedMarks totalMarks percentage correctCount incorrectCount unansweredCount timeTakenSeconds completedAt createdAt'
      )
      .populate('stream', 'name')
      .populate('subject', 'name')
      .populate('topic', 'name')
      .sort({ completedAt: 1, createdAt: 1 })
      .lean();

    const totalCompleted = completed.length;

    if (totalCompleted === 0) {
      return res.status(200).json({
        success: true,
        analytics: {
          totalCompleted: 0,
          overallAverageScore: null,
          bestScore: null,
          hasEnoughDataForTrend: false,
          improvementDelta: null,
          trendMessage:
            'Complete at least 3 interviews to calculate a reliable performance trend over time.',
          trendSeries: [],
          subjectPerformance: [],
          difficultyPerformance: [],
          modeComparison: {
            mcq: { attempts: 0, averageScore: null, accuracyRate: null },
            text: { attempts: 0, averageScore: null },
          },
          strongSubjects: [],
          needsImprovementSubjects: [],
        },
      });
    }

    const overallAverageScore = roundOneDecimal(
      completed.reduce((sum, i) => sum + (Number(i.percentage) || 0), 0) /
        totalCompleted
    );

    const bestScore = roundOneDecimal(
      Math.max(...completed.map((i) => Number(i.percentage) || 0))
    );

    const hasEnoughDataForTrend = totalCompleted >= 3;
    let improvementDelta = null;
    let trendMessage =
      'Complete at least 3 interviews to calculate a meaningful score trend.';

    if (hasEnoughDataForTrend) {
      const midpoint = Math.floor(totalCompleted / 2);
      const earlier = completed.slice(0, midpoint);
      const recent = completed.slice(midpoint);
      const earlierAvg =
        earlier.reduce((s, i) => s + (Number(i.percentage) || 0), 0) /
        earlier.length;
      const recentAvg =
        recent.reduce((s, i) => s + (Number(i.percentage) || 0), 0) /
        recent.length;
      improvementDelta = roundOneDecimal(recentAvg - earlierAvg);

      if (improvementDelta > 0) {
        trendMessage = `Your recent sessions average +${improvementDelta}% higher than your earlier attempts.`;
      } else if (improvementDelta < 0) {
        trendMessage = `Your recent sessions average ${improvementDelta}% compared to earlier attempts. Review weaker subjects below.`;
      } else {
        trendMessage = 'Your average score has remained steady across recent sessions.';
      }
    }

    const trendSeries = completed.slice(-15).map((item, idx) => ({
      index: idx + 1,
      id: item._id,
      date: item.completedAt || item.createdAt,
      percentage: Number(item.percentage) || 0,
      obtainedMarks: item.obtainedMarks,
      totalMarks: item.totalMarks,
      mode: item.mode,
      difficulty: item.difficulty,
      subjectName: getInterviewSubjectLabel(item),
    }));

    const subjectPerformance = aggregateSubjectPerformance(completed);

    const difficulties = ['easy', 'medium', 'hard', 'mixed'];
    const difficultyPerformance = difficulties.map((diff) => {
      const subset = completed.filter((i) => i.difficulty === diff);
      return {
        difficulty: diff,
        attempts: subset.length,
        averageScore:
          subset.length > 0
            ? roundOneDecimal(
                subset.reduce((s, i) => s + (Number(i.percentage) || 0), 0) /
                  subset.length
              )
            : null,
      };
    });

    const mcqAttempts = completed.filter((i) => i.mode === 'mcq');
    const textAttempts = completed.filter((i) => i.mode === 'text');

    const mcqTotalQs = mcqAttempts.reduce(
      (s, i) => s + (Number(i.totalQuestions) || 0),
      0
    );
    const mcqCorrectQs = mcqAttempts.reduce(
      (s, i) => s + (Number(i.correctCount) || 0),
      0
    );

    const modeComparison = {
      mcq: {
        attempts: mcqAttempts.length,
        averageScore:
          mcqAttempts.length > 0
            ? roundOneDecimal(
                mcqAttempts.reduce(
                  (s, i) => s + (Number(i.percentage) || 0),
                  0
                ) / mcqAttempts.length
              )
            : null,
        accuracyRate:
          mcqTotalQs > 0
            ? roundOneDecimal((mcqCorrectQs / mcqTotalQs) * 100)
            : null,
      },
      text: {
        attempts: textAttempts.length,
        averageScore:
          textAttempts.length > 0
            ? roundOneDecimal(
                textAttempts.reduce(
                  (s, i) => s + (Number(i.percentage) || 0),
                  0
                ) / textAttempts.length
              )
            : null,
      },
    };

    const strongSubjects = subjectPerformance.filter(
      (s) => s.averageScore >= 70
    );
    const needsImprovementSubjects = [...subjectPerformance]
      .filter((s) => s.averageScore < 70)
      .sort((a, b) => a.averageScore - b.averageScore);

    return res.status(200).json({
      success: true,
      analytics: {
        totalCompleted,
        overallAverageScore,
        bestScore,
        hasEnoughDataForTrend,
        improvementDelta,
        trendMessage,
        trendSeries,
        subjectPerformance,
        difficultyPerformance,
        modeComparison,
        strongSubjects,
        needsImprovementSubjects,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/student/profile
 */
const getStudentProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: sanitizeProfileUser(req.user),
  });
};

/**
 * PUT /api/student/profile
 * Updates allowed student profile fields. Email and role are strictly protected.
 */
const updateStudentProfile = async (req, res, next) => {
  try {
    const body = req.body || {};
    if (
      body.role !== undefined &&
      String(body.role) !== req.user.role
    ) {
      return res.status(403).json({
        success: false,
        message: 'Account role cannot be modified.',
      });
    }

    const { name, education, stream, course, college, skills } = body;

    if (name !== undefined) {
      const trimmedName = String(name).trim();
      if (trimmedName.length < 2 || trimmedName.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Full name must be between 2 and 100 characters.',
        });
      }
      req.user.name = trimmedName;
    }

    if (education !== undefined) {
      req.user.education = String(education).trim().slice(0, 120);
    }
    if (stream !== undefined) {
      req.user.stream = String(stream).trim().slice(0, 120);
    }
    if (course !== undefined) {
      req.user.course = String(course).trim().slice(0, 120);
    }
    if (college !== undefined) {
      req.user.college = String(college).trim().slice(0, 150);
    }
    if (skills !== undefined) {
      req.user.skills = normalizeSkills(skills).slice(0, 40);
    }

    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: sanitizeProfileUser(req.user),
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({
        success: false,
        message: firstError || 'Invalid profile fields.',
      });
    }
    next(error);
  }
};

/**
 * PATCH /api/student/onboarding
 * Persists first-time student onboarding completion or skip status across sessions/devices.
 */
const updateOnboardingStatus = async (req, res, next) => {
  try {
    if (req.user.role === 'admin') {
      return res.status(200).json({
        success: true,
        user: sanitizeProfileUser(req.user),
      });
    }

    const body = req.body || {};
    const status = String(body.status || '').trim().toLowerCase();
    if (status !== 'completed' && status !== 'skipped') {
      return res.status(400).json({
        success: false,
        message: 'Onboarding status must be completed or skipped.',
      });
    }

    req.user.onboardingStatus = status;
    req.user.onboardingUpdatedAt = new Date();
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: `Onboarding marked as ${status}.`,
      user: sanitizeProfileUser(req.user),
    });
  } catch (error) {
    next(error);
  }
};

const safelyCleanupAvatarFileIfUnused = async (
  userId,
  previousPicture,
  previousPublicId = ''
) => {
  if (!previousPicture && !previousPublicId) return;
  try {
    const referenceConditions = [];
    if (previousPicture) {
      referenceConditions.push({ profilePicture: previousPicture });
    }
    if (previousPublicId) {
      referenceConditions.push({ profilePicturePublicId: previousPublicId });
    }

    const stillReferenced = await User.exists({
      _id: { $ne: userId },
      $or: referenceConditions,
    });
    if (stillReferenced) return;

    if (previousPublicId) {
      await cloudinaryService.deleteAsset(previousPublicId, {
        resourceType: 'image',
        deliveryType: 'upload',
      });
    } else if (
      previousPicture &&
      previousPicture.startsWith(`${AVATAR_PUBLIC_PREFIX}/`)
    ) {
      deleteStoredAvatarFile(previousPicture);
    }
  } catch {
    // Ignore best-effort cleanup failure after primary persistence succeeds
  }
};

/**
 * POST /api/student/profile/picture
 * Uploads and persists a validated JPG/PNG/WebP profile picture to Cloudinary.
 */
const uploadProfilePicture = async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please select a JPG, PNG, or WebP image to upload.',
    });
  }

  const ext = path.extname(String(req.file.originalname || '')).toLowerCase();
  let uploadedPublicId = '';

  try {
    if (
      !req.file.size ||
      !verifyImageMagicBytesFromBuffer(req.file.buffer, ext)
    ) {
      return res.status(400).json({
        success: false,
        message:
          'Invalid or corrupted image file. Only genuine JPG, PNG, and WebP images are supported.',
      });
    }

    const targetPublicId = `${req.user._id}_${crypto.randomUUID()}`;
    const uploadResult = await cloudinaryService.uploadBuffer(req.file.buffer, {
      folder: cloudinaryService.CLOUDINARY_FOLDERS.PROFILE_PICTURES,
      public_id: targetPublicId,
      resource_type: 'image',
      type: 'upload',
      overwrite: false,
      transformation: [
        { width: 512, height: 512, crop: 'limit' },
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });

    uploadedPublicId = uploadResult.public_id;
    const previousPicture = req.user.profilePicture || '';
    const previousPublicId = req.user.profilePicturePublicId || '';
    const nextPicture = uploadResult.secure_url || uploadResult.url || '';

    req.user.profilePicture = nextPicture;
    req.user.profilePicturePublicId = uploadedPublicId;
    await req.user.save();

    if (
      (previousPicture && previousPicture !== nextPicture) ||
      (previousPublicId && previousPublicId !== uploadedPublicId)
    ) {
      await safelyCleanupAvatarFileIfUnused(
        req.user._id,
        previousPicture,
        previousPublicId
      );
    }

    return res.status(200).json({
      success: true,
      message: 'Profile picture updated successfully.',
      user: sanitizeProfileUser(req.user),
    });
  } catch (error) {
    if (uploadedPublicId) {
      try {
        await cloudinaryService.deleteAsset(uploadedPublicId, {
          resourceType: 'image',
          deliveryType: 'upload',
        });
      } catch {
        // Ignore rollback failure
      }
    }
    if (error?.statusCode === 503 || error?.statusCode === 502) {
      return res.status(error.statusCode).json({
        success: false,
        code: error.code,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * DELETE /api/student/profile/picture
 * Removes the authenticated user's profile picture and cleans up unused files safely.
 */
const removeProfilePicture = async (req, res, next) => {
  try {
    const previousPicture = req.user.profilePicture || '';
    const previousPublicId = req.user.profilePicturePublicId || '';
    if (!previousPicture && !previousPublicId) {
      return res.status(200).json({
        success: true,
        message: 'Profile picture removed.',
        user: sanitizeProfileUser(req.user),
      });
    }

    req.user.profilePicture = '';
    req.user.profilePicturePublicId = '';
    await req.user.save();

    await safelyCleanupAvatarFileIfUnused(
      req.user._id,
      previousPicture,
      previousPublicId
    );

    return res.status(200).json({
      success: true,
      message: 'Profile picture removed.',
      user: sanitizeProfileUser(req.user),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudentDashboard,
  getStudentAnalytics,
  getStudentProfile,
  updateStudentProfile,
  updateOnboardingStatus,
  uploadProfilePicture,
  removeProfilePicture,
};
