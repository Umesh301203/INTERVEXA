const fs = require('fs');
const path = require('path');
const Resume = require('../models/Resume');
const { isValidObjectId } = require('../utils/queryHelpers');
const {
  resolveSafeResumePath,
  deleteStoredResumeFile,
} = require('../utils/resumeStorage');
const {
  ResumeExtractionError,
  extractAndAnalyzeResume,
} = require('../utils/resumeExtractor');
const { recommendSubjectsForResume } = require('../utils/resumeMatcher');

const toExtractedProfilePayload = (parsed) => ({
  extractedWordCount: parsed.extractedWordCount || 0,
  detectedSkills: parsed.detectedSkills || [],
  projectOrExperienceSkills: parsed.projectOrExperienceSkills || [],
  domainHints: parsed.domainHints || [],
  keywords: parsed.keywords || [],
  sectionsFound: parsed.sectionsFound || [],
  sectionsPresent: parsed.sectionsPresent || {},
  hasProjectsOrExperience: Boolean(parsed.hasProjectsOrExperience),
  summary: parsed.summary || {
    technicalSkills: [],
    programmingLanguages: [],
    frameworksAndLibraries: [],
    databases: [],
    toolsAndTechnologies: [],
    education: [],
    projects: [],
    workExperience: [],
    certifications: [],
  },
  extractedAt: new Date(),
});

const ensureParsedSummaryForResume = async (resumeDoc) => {
  if (
    resumeDoc.extractionStatus === 'ready' &&
    resumeDoc.extractedSummary &&
    resumeDoc.extractedSummary.summary
  ) {
    return resumeDoc.extractedSummary;
  }

  try {
    const parsed = await extractAndAnalyzeResume(resumeDoc);
    const payload = toExtractedProfilePayload(parsed);

    await Resume.updateOne(
      { _id: resumeDoc._id, student: resumeDoc.student },
      {
        $set: {
          extractionStatus: 'ready',
          extractionError: { code: '', message: '' },
          extractedSummary: payload,
        },
      }
    );

    return payload;
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      await Resume.updateOne(
        { _id: resumeDoc._id, student: resumeDoc.student },
        {
          $set: {
            extractionStatus: 'failed',
            extractionError: {
              code: error.code || 'EXTRACTION_FAILED',
              message: error.message,
            },
            extractedSummary: null,
          },
        }
      );
    }
    throw error;
  }
};

const sanitizeDisplayFilename = (name) =>
  path
    .basename(String(name || 'resume'))
    .replace(/[^\w.\s-]/g, '_')
    .trim()
    .slice(0, 180) || 'resume';

const serializeResume = (doc) => ({
  id: doc._id,
  originalName: doc.originalName,
  mimeType: doc.mimeType,
  extension: doc.extension,
  sizeBytes: doc.sizeBytes,
  isActive: doc.isActive,
  extractionStatus: doc.extractionStatus || 'pending',
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

/**
 * GET /api/resumes
 * Lists resumes belonging strictly to the authenticated student.
 */
const getMyResumes = async (req, res, next) => {
  try {
    const items = await Resume.find({ student: req.user._id })
      .sort({ isActive: -1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      items: items.map(serializeResume),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/resumes
 * Uploads a validated resume (PDF/DOC/DOCX <= 5MB) and saves metadata in MongoDB.
 */
const uploadResume = async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please select a PDF, DOC, or DOCX file to upload.',
    });
  }

  const storedName = req.file.filename;
  const ext = path.extname(storedName).toLowerCase();
  const originalName = sanitizeDisplayFilename(req.file.originalname);

  try {
    // Parse and validate readable resume content before committing DB changes
    // so unreadable/scanned PDFs never displace a student's existing valid active resume.
    const parsed = await extractAndAnalyzeResume({
      storedName,
      extension: ext,
    });
    const extractedPayload = toExtractedProfilePayload(parsed);

    const existingCount = await Resume.countDocuments({ student: req.user._id });
    const shouldActivate =
      existingCount === 0 ||
      req.body?.setAsActive === 'true' ||
      Boolean(req.body?.replaceResumeId);

    if (shouldActivate && existingCount > 0) {
      await Resume.updateMany(
        { student: req.user._id, isActive: true },
        { $set: { isActive: false } }
      );
    }

    const resume = await Resume.create({
      student: req.user._id,
      originalName,
      storedName,
      mimeType: req.file.mimetype,
      extension: ext,
      sizeBytes: req.file.size,
      storageDriver: 'local',
      isActive: shouldActivate,
      extractionStatus: 'ready',
      extractionError: { code: '', message: '' },
      extractedSummary: extractedPayload,
    });

    // If explicitly replacing a specific previous resume owned by this student, remove it only after new upload succeeds
    const replaceId = req.body?.replaceResumeId;
    if (replaceId && isValidObjectId(replaceId)) {
      const oldResume = await Resume.findById(replaceId);
      if (oldResume && oldResume.student.toString() === req.user._id.toString()) {
        const oldStoredName = oldResume.storedName;
        await oldResume.deleteOne();
        deleteStoredResumeFile(oldStoredName);
      }
    }

    const recommendations = await recommendSubjectsForResume(extractedPayload);

    return res.status(201).json({
      success: true,
      message: 'Resume uploaded and analyzed successfully.',
      item: serializeResume(resume),
      insights: {
        hasResume: true,
        resume: serializeResume(resume),
        summary: extractedPayload.summary,
        analysis: {
          extractedWordCount: extractedPayload.extractedWordCount,
          detectedSkills: extractedPayload.detectedSkills,
          projectOrExperienceSkills: extractedPayload.projectOrExperienceSkills,
          sectionsFound: extractedPayload.sectionsFound,
          sectionsPresent: extractedPayload.sectionsPresent,
          extractorMethod: 'rule-based-v2',
        },
        recommendations,
      },
    });
  } catch (error) {
    // Clean up failed/orphaned uploaded file without modifying existing valid resumes
    try {
      deleteStoredResumeFile(storedName);
    } catch {
      // ignore cleanup failure
    }
    if (error instanceof ResumeExtractionError) {
      return res.status(error.statusCode || 422).json({
        success: false,
        code: error.code,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * PATCH /api/resumes/:id/active
 * Marks one of the student's resumes as the active resume.
 */
const setActiveResume = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume ID.' });
    }

    const resume = await Resume.findById(id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only manage your own resumes.',
      });
    }

    await Resume.updateMany(
      { student: req.user._id, _id: { $ne: resume._id } },
      { $set: { isActive: false } }
    );
    resume.isActive = true;
    await resume.save();

    return res.status(200).json({
      success: true,
      message: 'Active resume updated.',
      item: serializeResume(resume),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/resumes/:id/download
 * Streams the private resume file only to its owner.
 */
const downloadResume = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume ID.' });
    }

    const resume = await Resume.findById(id).lean();
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You cannot access another student’s resume.',
      });
    }

    const filePath = resolveSafeResumePath(resume.storedName);
    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'Resume file could not be found on storage.',
      });
    }

    const dispositionType =
      req.query.preview === 'true' && resume.mimeType === 'application/pdf'
        ? 'inline'
        : 'attachment';

    const safeDownloadName = sanitizeDisplayFilename(resume.originalName);

    res.setHeader('Content-Type', resume.mimeType);
    res.setHeader(
      'Content-Disposition',
      `${dispositionType}; filename="${safeDownloadName}"`
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const stream = fs.createReadStream(filePath);
    stream.on('error', (err) => next(err));
    return stream.pipe(res);
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/resumes/:id
 * Deletes both the database record and stored file for owner only.
 */
const deleteResume = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume ID.' });
    }

    const resume = await Resume.findById(id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You cannot delete another student’s resume.',
      });
    }

    const wasActive = resume.isActive;
    const storedName = resume.storedName;

    await resume.deleteOne();
    deleteStoredResumeFile(storedName);

    if (wasActive) {
      const newestRemaining = await Resume.findOne({ student: req.user._id }).sort({
        createdAt: -1,
      });
      if (newestRemaining) {
        newestRemaining.isActive = true;
        await newestRemaining.save();
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Resume deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/resumes/:id/analysis
 * Extracts actual text and detects skills/sections from the owner's uploaded resume.
 */
const getResumeAnalysis = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume ID.' });
    }

    const resume = await Resume.findById(id).lean();
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only inspect your own resumes.',
      });
    }

    const parsed = await ensureParsedSummaryForResume(resume);
    const recommendations = await recommendSubjectsForResume(parsed);

    return res.status(200).json({
      success: true,
      resume: serializeResume(resume),
      summary: parsed.summary,
      analysis: {
        extractedWordCount: parsed.extractedWordCount,
        detectedSkills: parsed.detectedSkills,
        projectOrExperienceSkills: parsed.projectOrExperienceSkills,
        sectionsFound: parsed.sectionsFound,
        sectionsPresent: parsed.sectionsPresent,
        extractorMethod: 'rule-based-v2',
      },
      recommendations,
    });
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      return res.status(error.statusCode || 422).json({
        success: false,
        code: error.code,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * GET /api/resumes/active/insights
 * Returns structured Resume Summary + live MongoDB subject recommendations
 * for the authenticated student's active resume (or latest uploaded resume).
 */
const getActiveResumeInsights = async (req, res, next) => {
  try {
    const resume =
      (await Resume.findOne({ student: req.user._id, isActive: true })
        .sort({ createdAt: -1 })
        .lean()) ||
      (await Resume.findOne({ student: req.user._id })
        .sort({ createdAt: -1 })
        .lean());

    if (!resume) {
      return res.status(200).json({
        success: true,
        hasResume: false,
        resume: null,
        summary: null,
        analysis: null,
        recommendations: [],
      });
    }

    const parsed = await ensureParsedSummaryForResume(resume);
    const recommendations = await recommendSubjectsForResume(parsed);

    return res.status(200).json({
      success: true,
      hasResume: true,
      resume: serializeResume(resume),
      summary: parsed.summary,
      analysis: {
        extractedWordCount: parsed.extractedWordCount,
        detectedSkills: parsed.detectedSkills,
        projectOrExperienceSkills: parsed.projectOrExperienceSkills,
        sectionsFound: parsed.sectionsFound,
        sectionsPresent: parsed.sectionsPresent,
        extractorMethod: 'rule-based-v2',
      },
      recommendations,
    });
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      return res.status(error.statusCode || 422).json({
        success: false,
        hasResume: true,
        code: error.code,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * GET /api/resumes/:id/insights
 * Returns structured Resume Summary + live MongoDB subject recommendations for a specific resume.
 */
const getResumeInsightsById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume ID.' });
    }

    const resume = await Resume.findById(id).lean();
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (resume.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only inspect your own resumes.',
      });
    }

    const parsed = await ensureParsedSummaryForResume(resume);
    const recommendations = await recommendSubjectsForResume(parsed);

    return res.status(200).json({
      success: true,
      hasResume: true,
      resume: serializeResume(resume),
      summary: parsed.summary,
      analysis: {
        extractedWordCount: parsed.extractedWordCount,
        detectedSkills: parsed.detectedSkills,
        projectOrExperienceSkills: parsed.projectOrExperienceSkills,
        sectionsFound: parsed.sectionsFound,
        sectionsPresent: parsed.sectionsPresent,
        extractorMethod: 'rule-based-v2',
      },
      recommendations,
    });
  } catch (error) {
    if (error instanceof ResumeExtractionError) {
      return res.status(error.statusCode || 422).json({
        success: false,
        hasResume: true,
        code: error.code,
        message: error.message,
      });
    }
    next(error);
  }
};

module.exports = {
  getMyResumes,
  uploadResume,
  setActiveResume,
  downloadResume,
  deleteResume,
  getResumeAnalysis,
  getActiveResumeInsights,
  getResumeInsightsById,
};
