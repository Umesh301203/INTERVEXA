const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');

const STREAMS_DATA = require('./data/streamsData');
const CURRICULUM_PART_1 = require('./data/curriculumPart1');
const CURRICULUM_PART_2 = require('./data/curriculumPart2');
const CURRICULUM_PART_3 = require('./data/curriculumPart3');
const CURRICULUM_PART_4 = require('./data/curriculumPart4');

const ALL_CURRICULUM = [
  ...CURRICULUM_PART_1,
  ...CURRICULUM_PART_2,
  ...CURRICULUM_PART_3,
  ...CURRICULUM_PART_4,
];

/**
 * Idempotently seeds all 45 streams, their subjects, topics, and starter questions.
 * Uses $setOnInsert + upsert so restarts never duplicate records or overwrite admin edits.
 * Never creates or deletes User/Admin accounts.
 */
const seedCurriculum = async ({ silent = false } = {}) => {
  // 1. Upsert all 45 streams
  const streamOps = STREAMS_DATA.map((stream) => ({
    updateOne: {
      filter: { slug: Stream.toSlug(stream.name) },
      update: {
        $setOnInsert: {
          name: stream.name,
          slug: Stream.toSlug(stream.name),
          description: stream.description,
          isActive: true,
        },
      },
      upsert: true,
    },
  }));

  await Stream.bulkWrite(streamOps, { ordered: false });
  const streams = await Stream.find({}, '_id name slug').lean();
  const streamMap = new Map(streams.map((s) => [s.name, s._id]));

  // 2. Upsert all subjects across all streams
  const subjectOps = [];
  for (const streamEntry of ALL_CURRICULUM) {
    const streamId = streamMap.get(streamEntry.streamName);
    if (!streamId) continue;

    for (const subject of streamEntry.subjects) {
      subjectOps.push({
        updateOne: {
          filter: { stream: streamId, name: subject.name },
          update: {
            $setOnInsert: {
              name: subject.name,
              description: subject.description,
              stream: streamId,
              isActive: true,
            },
          },
          upsert: true,
        },
      });
    }
  }

  if (subjectOps.length > 0) {
    await Subject.bulkWrite(subjectOps, { ordered: false });
  }

  const subjects = await Subject.find({}, '_id name stream').lean();
  const subjectMap = new Map(
    subjects.map((subj) => [`${subj.stream.toString()}::${subj.name}`, subj._id])
  );

  // 3. Upsert all topics across all subjects
  const topicOps = [];
  for (const streamEntry of ALL_CURRICULUM) {
    const streamId = streamMap.get(streamEntry.streamName);
    if (!streamId) continue;

    for (const subject of streamEntry.subjects) {
      const subjectId = subjectMap.get(`${streamId.toString()}::${subject.name}`);
      if (!subjectId) continue;

      for (const topicName of subject.topics) {
        topicOps.push({
          updateOne: {
            filter: { subject: subjectId, name: topicName },
            update: {
              $setOnInsert: {
                name: topicName,
                description: `${topicName} practice for ${subject.name}.`,
                stream: streamId,
                subject: subjectId,
                isActive: true,
              },
            },
            upsert: true,
          },
        });
      }
    }
  }

  if (topicOps.length > 0) {
    await Topic.bulkWrite(topicOps, { ordered: false });
  }

  const topics = await Topic.find({}, '_id name subject').lean();
  const topicMap = new Map(
    topics.map((topic) => [`${topic.subject.toString()}::${topic.name}`, topic._id])
  );

  // 4. Upsert all MCQ and Text questions
  const questionOps = [];
  for (const streamEntry of ALL_CURRICULUM) {
    const streamId = streamMap.get(streamEntry.streamName);
    if (!streamId) continue;

    for (const subject of streamEntry.subjects) {
      const subjectId = subjectMap.get(`${streamId.toString()}::${subject.name}`);
      if (!subjectId) continue;

      const resolveTopicId = (topicIdx) => {
        const topicName = subject.topics[topicIdx] || subject.topics[0];
        return topicMap.get(`${subjectId.toString()}::${topicName}`);
      };

      for (const [topicIdx, difficulty, category, questionText, options, correctIdx] of subject.mcqs) {
        const topicId = resolveTopicId(topicIdx);
        if (!topicId) continue;

        questionOps.push({
          updateOne: {
            filter: { subject: subjectId, topic: topicId, questionText },
            update: {
              $setOnInsert: {
                type: 'mcq',
                category,
                difficulty,
                stream: streamId,
                subject: subjectId,
                topic: topicId,
                questionText,
                options,
                correctAnswer: options[correctIdx],
                referenceAnswer: '',
                marks: difficulty === 'hard' ? 2 : 1,
                isActive: true,
              },
            },
            upsert: true,
          },
        });
      }

      for (const [topicIdx, difficulty, category, questionText, referenceAnswer] of subject.texts) {
        const topicId = resolveTopicId(topicIdx);
        if (!topicId) continue;

        questionOps.push({
          updateOne: {
            filter: { subject: subjectId, topic: topicId, questionText },
            update: {
              $setOnInsert: {
                type: 'text',
                category,
                difficulty,
                stream: streamId,
                subject: subjectId,
                topic: topicId,
                questionText,
                options: [],
                correctAnswer: '',
                referenceAnswer,
                marks: 5,
                isActive: true,
              },
            },
            upsert: true,
          },
        });
      }
    }
  }

  if (questionOps.length > 0) {
    await Question.bulkWrite(questionOps, { ordered: false });
  }

  const [streamCount, subjectCount, topicCount, questionCount] = await Promise.all([
    Stream.countDocuments(),
    Subject.countDocuments(),
    Topic.countDocuments(),
    Question.countDocuments(),
  ]);

  if (!silent) {
    console.log(
      `Content seed verified: ${streamCount} streams, ${subjectCount} subjects, ${topicCount} topics, ${questionCount} questions.`
    );
  }

  return { streamCount, subjectCount, topicCount, questionCount };
};

// Allow standalone CLI execution: `node seeds/seedContent.js`
if (require.main === module) {
  dotenv.config();
  (async () => {
    const connected = await connectDB();
    if (!connected) {
      console.error('Cannot run content seed without a MongoDB connection.');
      process.exit(1);
    }

    try {
      await seedCurriculum({ silent: false });
      await mongoose.disconnect();
      process.exit(0);
    } catch (error) {
      console.error(`Content seed failed: ${error.message}`);
      await mongoose.disconnect();
      process.exit(1);
    }
  })();
}

module.exports = seedCurriculum;
