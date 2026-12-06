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
 * GET /api/admin/topics
 */
const getAdminTopics = async (req, res, next) => {
  try {
    const { stream, subject, search = '', isActive } = req.query;
    const { page, limit, skip } = parsePagination(req.query, 25, 100);

    const filter = {};
    if (stream) {
      if (!isValidObjectId(stream)) {
        return res.status(400).json({ success: false, message: 'Invalid stream filter.' });
      }
      filter.stream = stream;
    }
    if (subject) {
      if (!isValidObjectId(subject)) {
        return res.status(400).json({ success: false, message: 'Invalid subject filter.' });
      }
      filter.subject = subject;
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
      Topic.find(filter)
        .populate('stream', 'name isActive')
        .populate('subject', 'name isActive')
        .sort({ name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Topic.countDocuments(filter),
    ]);

    const topicIds = items.map((t) => t._id);
    const questionCounts = await Question.aggregate([
      { $match: { topic: { $in: topicIds } } },
      { $group: { _id: '$topic', count: { $sum: 1 } } },
    ]);

    const questionCountMap = new Map(
      questionCounts.map((c) => [c._id.toString(), c.count])
    );

    const enriched = items.map((item) => ({
      ...item,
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
 * POST /api/admin/topics
 */
const createTopic = async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const description = String(body.description || '').trim();
    const subjectId = body.subject;
    const isActive = parseBooleanInput(body.isActive, true);

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Topic name must be at least 2 characters long.',
      });
    }

    if (!isValidObjectId(subjectId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid subject is required.',
      });
    }

    const subjectDoc = await Subject.findById(subjectId);
    if (!subjectDoc) {
      return res.status(404).json({
        success: false,
        message: 'Selected subject was not found.',
      });
    }

    const duplicate = await Topic.findOne({
      subject: subjectId,
      name: new RegExp(`^${escapeRegex(name)}$`, 'i'),
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'This topic already exists under the selected subject.',
      });
    }

    const topic = await Topic.create({
      name,
      description,
      stream: subjectDoc.stream,
      subject: subjectDoc._id,
      isActive,
    });

    const populated = await Topic.findById(topic._id)
      .populate('stream', 'name isActive')
      .populate('subject', 'name isActive')
      .lean();

    return res.status(201).json({
      success: true,
      message: 'Topic created successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'This topic already exists under the selected subject.')) return;
    next(error);
  }
};

/**
 * PUT /api/admin/topics/:id
 */
const updateTopic = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid topic ID.' });
    }

    const topic = await Topic.findById(id);
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found.' });
    }

    const body = req.body || {};
    let nextSubjectId = topic.subject.toString();
    let movedSubject = null;
    if (body.subject && body.subject !== nextSubjectId) {
      if (!isValidObjectId(body.subject)) {
        return res.status(400).json({ success: false, message: 'Invalid subject ID.' });
      }
      const nextSubject = await Subject.findById(body.subject);
      if (!nextSubject) {
        return res.status(404).json({ success: false, message: 'Target subject not found.' });
      }
      movedSubject = nextSubject;
      nextSubjectId = nextSubject._id.toString();
      topic.subject = nextSubject._id;
      topic.stream = nextSubject.stream;
    }

    if (body.name !== undefined) {
      const nextName = String(body.name).trim();
      if (nextName.length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Topic name must be at least 2 characters long.',
        });
      }
      const duplicate = await Topic.findOne({
        _id: { $ne: id },
        subject: nextSubjectId,
        name: new RegExp(`^${escapeRegex(nextName)}$`, 'i'),
      });
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Another topic with this name already exists in this subject.',
        });
      }
      topic.name = nextName;
    }

    if (body.description !== undefined) {
      topic.description = String(body.description).trim();
    }

    if (body.isActive !== undefined) {
      topic.isActive = parseBooleanInput(body.isActive, topic.isActive);
    }

    await topic.save();

    // Cascade child questions only after parent topic save succeeds
    if (movedSubject) {
      await Question.updateMany(
        { topic: id },
        { subject: movedSubject._id, stream: movedSubject.stream }
      );
    }

    const populated = await Topic.findById(topic._id)
      .populate('stream', 'name isActive')
      .populate('subject', 'name isActive')
      .lean();

    return res.status(200).json({
      success: true,
      message: 'Topic updated successfully.',
      item: populated,
    });
  } catch (error) {
    if (handleWriteError(error, res, 'Another topic with this name already exists in this subject.')) return;
    next(error);
  }
};

/**
 * PATCH /api/admin/topics/:id/status
 */
const toggleTopicStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid topic ID.' });
    }

    const topic = await Topic.findById(id);
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found.' });
    }

    const body = req.body || {};
    topic.isActive =
      body.isActive !== undefined
        ? parseBooleanInput(body.isActive, topic.isActive)
        : !topic.isActive;
    await topic.save();

    return res.status(200).json({
      success: true,
      message: `Topic ${topic.isActive ? 'activated' : 'deactivated'}.`,
      item: topic,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/topics/:id
 * Prevents accidental deletion when questions depend on this topic.
 */
const deleteTopic = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid topic ID.' });
    }

    const topic = await Topic.findById(id);
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found.' });
    }

    const hasQuestions = await Question.exists({ topic: id });
    if (hasQuestions) {
      return res.status(409).json({
        success: false,
        message:
          'Cannot delete topic because existing questions depend on it. Deactivate it or remove those questions first.',
      });
    }

    await topic.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Topic deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/catalog/topics
 * Read-only active topics for authenticated students.
 */
const getCatalogTopics = async (req, res, next) => {
  try {
    const { stream, subject, search = '' } = req.query;
    const filter = { isActive: true };

    if (subject) {
      if (!isValidObjectId(subject)) {
        return res.status(400).json({ success: false, message: 'Invalid subject ID.' });
      }
      const subjectDoc = await Subject.findOne({ _id: subject, isActive: true }).lean();
      if (!subjectDoc) {
        return res.status(200).json({ success: true, items: [], total: 0 });
      }
      filter.subject = subject;
    } else if (stream) {
      if (!isValidObjectId(stream)) {
        return res.status(400).json({ success: false, message: 'Invalid stream ID.' });
      }
      const activeSubjects = await Subject.find({
        stream,
        isActive: true,
      }).distinct('_id');
      filter.subject = { $in: activeSubjects };
    } else {
      const activeStreamIds = await Stream.find({ isActive: true }).distinct('_id');
      const activeSubjects = await Subject.find({
        stream: { $in: activeStreamIds },
        isActive: true,
      }).distinct('_id');
      filter.subject = { $in: activeSubjects };
    }

    const searchText = asTrimmedString(search);
    if (searchText) {
      const regex = new RegExp(escapeRegex(searchText), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const items = await Topic.find(filter)
      .populate('subject', 'name')
      .select('name description stream subject')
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
  getAdminTopics,
  createTopic,
  updateTopic,
  toggleTopicStatus,
  deleteTopic,
  getCatalogTopics,
};
