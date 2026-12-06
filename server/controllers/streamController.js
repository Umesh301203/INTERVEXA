const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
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
 * GET /api/admin/streams
 * Lists all streams with optional search, status filter, pagination, and subject/question counts.
 */
const getAdminStreams = async (req, res, next) => {
  try {
    const { search = '', isActive } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 50, 100);

    const searchText = asTrimmedString(search);
    const filter = {};
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const activeFilter = parseActiveFilter(isActive);
    if (activeFilter !== undefined) {
      filter.isActive = activeFilter;
    }

    const [items, total] = await Promise.all([
      Stream.find(filter).sort({ name: 1 }).skip(skip).limit(limit).lean(),
      Stream.countDocuments(filter),
    ]);

    const streamIds = items.map((item) => item._id);
    const [subjectCounts, questionCounts] = await Promise.all([
      Subject.aggregate([
        { $match: { stream: { $in: streamIds } } },
        { $group: { _id: '$stream', count: { $sum: 1 } } },
      ]),
      Question.aggregate([
        { $match: { stream: { $in: streamIds } } },
        { $group: { _id: '$stream', count: { $sum: 1 } } },
      ]),
    ]);

    const subjectCountMap = new Map(
      subjectCounts.map((c) => [c._id.toString(), c.count])
    );
    const questionCountMap = new Map(
      questionCounts.map((c) => [c._id.toString(), c.count])
    );

    const enriched = items.map((item) => ({
      ...item,
      subjectCount: subjectCountMap.get(item._id.toString()) || 0,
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
 * POST /api/admin/streams
 */
const createStream = async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const description = String(body.description || '').trim();
    const isActive = parseBooleanInput(body.isActive, true);

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Stream name must be at least 2 characters long.',
      });
    }

    const slug = Stream.toSlug(name);
    const duplicate = await Stream.findOne({
      $or: [{ slug }, { name: new RegExp(`^${escapeRegex(name)}$`, 'i') }],
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'A stream with this name already exists.',
      });
    }

    const stream = await Stream.create({ name, slug, description, isActive });

    return res.status(201).json({
      success: true,
      message: 'Stream created successfully.',
      item: stream,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'A stream with this name already exists.')) return;
    next(error);
  }
};

/**
 * PUT /api/admin/streams/:id
 */
const updateStream = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
    }

    const stream = await Stream.findById(id);
    if (!stream) {
      return res.status(404).json({ success: false, message: 'Stream not found.' });
    }

    const body = req.body || {};
    if (body.name !== undefined) {
      const nextName = String(body.name).trim();
      if (nextName.length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Stream name must be at least 2 characters long.',
        });
      }
      const nextSlug = Stream.toSlug(nextName);
      const duplicate = await Stream.findOne({
        _id: { $ne: id },
        $or: [
          { slug: nextSlug },
          { name: new RegExp(`^${escapeRegex(nextName)}$`, 'i') },
        ],
      });
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Another stream with this name already exists.',
        });
      }
      stream.name = nextName;
      stream.slug = nextSlug;
    }

    if (body.description !== undefined) {
      stream.description = String(body.description).trim();
    }

    if (body.isActive !== undefined) {
      stream.isActive = parseBooleanInput(body.isActive, stream.isActive);
    }

    await stream.save();

    return res.status(200).json({
      success: true,
      message: 'Stream updated successfully.',
      item: stream,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'Another stream with this name already exists.')) return;
    next(error);
  }
};

/**
 * PATCH /api/admin/streams/:id/status
 */
const toggleStreamStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
    }

    const stream = await Stream.findById(id);
    if (!stream) {
      return res.status(404).json({ success: false, message: 'Stream not found.' });
    }

    const body = req.body || {};
    stream.isActive =
      body.isActive !== undefined
        ? parseBooleanInput(body.isActive, stream.isActive)
        : !stream.isActive;
    await stream.save();

    return res.status(200).json({
      success: true,
      message: `Stream ${stream.isActive ? 'activated' : 'deactivated'}.`,
      item: stream,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/streams/:id
 * Blocks deletion when dependent subjects or questions exist.
 */
const deleteStream = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
    }

    const stream = await Stream.findById(id);
    if (!stream) {
      return res.status(404).json({ success: false, message: 'Stream not found.' });
    }

    const [hasSubjects, hasQuestions] = await Promise.all([
      Subject.exists({ stream: id }),
      Question.exists({ stream: id }),
    ]);

    if (hasSubjects || hasQuestions) {
      return res.status(409).json({
        success: false,
        message:
          'Cannot delete stream while subjects or questions depend on it. Deactivate it or remove dependent items first.',
      });
    }

    await stream.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Stream deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/catalog/streams
 * Read-only active streams for authenticated students.
 */
const getCatalogStreams = async (req, res, next) => {
  try {
    const { search = '' } = req.query;
    const searchText = asTrimmedString(search);
    const filter = { isActive: true };
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const items = await Stream.find(filter)
      .select('name slug description')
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
  getAdminStreams,
  createStream,
  updateStream,
  toggleStreamStatus,
  deleteStream,
  getCatalogStreams,
};
