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

/**
 * GET /api/admin/subjects
 */
const getAdminSubjects = async (req, res, next) => {
  try {
    const { stream, search = '', isActive } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 25, 100);

    const filter = {};
    if (stream) {
      if (!isValidObjectId(stream)) {
        return res.status(400).json({ success: false, message: 'Invalid stream filter.' });
      }
      filter.stream = stream;
    }

    const searchText = asTrimmedString(search);
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const activeFilter = parseActiveFilter(isActive);
    if (activeFilter !== undefined) {
      filter.isActive = activeFilter;
    }

    const [items, total] = await Promise.all([
      Subject.find(filter)
        .populate('stream', 'name isActive')
        .sort({ name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Subject.countDocuments(filter),
    ]);

    const subjectIds = items.map((s) => s._id);
    const [topicCounts, questionCounts] = await Promise.all([
      Topic.aggregate([
        { $match: { subject: { $in: subjectIds } } },
        { $group: { _id: '$subject', count: { $sum: 1 } } },
      ]),
      Question.aggregate([
        { $match: { subject: { $in: subjectIds } } },
        { $group: { _id: '$subject', count: { $sum: 1 } } },
      ]),
    ]);

    const topicCountMap = new Map(topicCounts.map((c) => [c._id.toString(), c.count]));
    const questionCountMap = new Map(questionCounts.map((c) => [c._id.toString(), c.count]));

    const enriched = items.map((item) => ({
      ...item,
      topicCount: topicCountMap.get(item._id.toString()) || 0,
      questionCount: questionCountMap.get(item._id.toString()) || 0,
    }));

    return res.status(200).json({
      success: true,
      items: enriched,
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
 * POST /api/admin/subjects
 */
const createSubject = async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const description = String(body.description || '').trim();
    const streamId = body.stream;
    const isActive = parseBooleanInput(body.isActive, true);

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Subject name must be at least 2 characters long.',
      });
    }

    if (!isValidObjectId(streamId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid stream is required.',
      });
    }

    const streamExists = await Stream.findById(streamId);
    if (!streamExists) {
      return res.status(404).json({
        success: false,
        message: 'Selected stream was not found.',
      });
    }

    const duplicate = await Subject.findOne({
      stream: streamId,
      name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'This subject already exists in the selected stream.',
      });
    }

    const subject = await Subject.create({
      name,
      description,
      stream: streamId,
      isActive,
    });

    const populated = await Subject.findById(subject._id)
      .populate('stream', 'name isActive')
      .lean();

    return res.status(201).json({
      success: true,
      message: 'Subject created successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'This subject already exists in the selected stream.')) return;
    next(error);
  }
};

/**
 * PUT /api/admin/subjects/:id
 */
const updateSubject = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid subject ID.' });
    }

    const subject = await Subject.findById(id);
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found.' });
    }

    const body = req.body || {};
    const prevStreamId = subject.stream.toString();
    const nextStreamId = body.stream || prevStreamId;
    if (!isValidObjectId(nextStreamId)) {
      return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
    }

    const streamChanged = Boolean(body.stream && body.stream !== prevStreamId);
    if (streamChanged) {
      const streamExists = await Stream.exists({ _id: nextStreamId });
      if (!streamExists) {
        return res.status(404).json({ success: false, message: 'Target stream not found.' });
      }
      subject.stream = nextStreamId;
    }

    if (body.name !== undefined) {
      const nextName = String(body.name).trim();
      if (nextName.length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Subject name must be at least 2 characters long.',
        });
      }
      const duplicate = await Subject.findOne({
        _id: { $ne: id },
        stream: nextStreamId,
        name: new RegExp(`^${escapeRegex(nextName)}$`, 'i'),
      });
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Another subject with this name already exists in this stream.',
        });
      }
      subject.name = nextName;
    }

    if (body.description !== undefined) {
      subject.description = String(body.description).trim();
    }

    if (body.isActive !== undefined) {
      subject.isActive = parseBooleanInput(body.isActive, subject.isActive);
    }

    await subject.save();

    // Keep child topics and questions in sync only after parent save succeeds
    if (streamChanged) {
      await Promise.all([
        Topic.updateMany({ subject: id }, { stream: nextStreamId }),
        Question.updateMany({ subject: id }, { stream: nextStreamId }),
      ]);
    }

    const populated = await Subject.findById(subject._id)
      .populate('stream', 'name isActive')
      .lean();

    return res.status(200).json({
      success: true,
      message: 'Subject updated successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'Another subject with this name already exists in this stream.')) return;
    next(error);
  }
};

/**
 * PATCH /api/admin/subjects/:id/status
 */
const toggleSubjectStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid subject ID.' });
    }

    const subject = await Subject.findById(id);
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found.' });
    }

    const body = req.body || {};
    subject.isActive =
      body.isActive !== undefined
        ? parseBooleanInput(body.isActive, subject.isActive)
        : !subject.isActive;
    await subject.save();

    return res.status(200).json({
      success: true,
      message: `Subject ${subject.isActive ? 'activated' : 'deactivated'}.`,
      item: subject,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/subjects/:id
 * Prevents accidental deletion when topics or questions depend on this subject.
 */
const deleteSubject = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid subject ID.' });
    }

    const subject = await Subject.findById(id);
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found.' });
    }

    const [hasQuestions, hasTopics] = await Promise.all([
      Question.exists({ subject: id }),
      Topic.exists({ subject: id }),
    ]);

    if (hasQuestions) {
      return res.status(409).json({
        success: false,
        message:
          'Cannot delete subject because existing questions depend on it. Deactivate it or remove those questions first.',
      });
    }

    if (hasTopics) {
      return res.status(409).json({
        success: false,
        message:
          'Cannot delete subject while topics still belong to it. Remove its topics first.',
      });
    }

    await subject.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Subject deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/catalog/subjects
 * Read-only active subjects for authenticated students, optionally filtered by stream.
 */
const getCatalogSubjects = async (req, res, next) => {
  try {
    const { stream, search = '' } = req.query;
    const filter = { isActive: true };

    if (stream) {
      if (!isValidObjectId(stream)) {
        return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
      }
      const streamDoc = await Stream.findOne({ _id: stream, isActive: true }).lean();
      if (!streamDoc) {
        return res.status(200).json({ success: true, items: [], total: 0 });
      }
      filter.stream = stream;
    } else {
      const activeStreamIds = await Stream.find({ isActive: true }).distinct('_id');
      filter.stream = { $in: activeStreamIds };
    }

    const searchText = asTrimmedString(search);
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const items = await Subject.find(filter)
      .populate('stream', 'name slug')
      .select('name description stream')
      .sort({ name: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      items,
      total: items.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminSubjects,
  createSubject,
  updateSubject,
  toggleSubjectStatus,
  deleteSubject,
  getCatalogSubjects,
};
