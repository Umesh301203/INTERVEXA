/**
 * Safe, idempotent, insert-only curriculum expansion runner.
 *
 * Modes:
 *   node seeds/runExpansionBatch.js --batch=1 --offline   (pure schema/duplicate validation, no DB)
 *   node seeds/runExpansionBatch.js --batch=1 --dry-run   (default: read-only reconciliation against MongoDB)
 *   node seeds/runExpansionBatch.js --batch=1 --apply     (insert-only $setOnInsert upserts; never overwrites/deletes)
 */

const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const connectDB = require('../config/db');
const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');

const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);
const VALID_CATEGORIES = new Set(['technical', 'hr']);

const BATCH_REGISTRY = {
  1: [
    './data/priority1PartA',
    './data/priority1PartB',
    './data/priority1PartC',
  ],
  2: [
    './data/priority2',
  ],
  3: [
    './data/priority3PartA',
    './data/priority3PartB',
    './data/priority3PartC',
  ],
  all23: [
    './data/priority2',
    './data/priority3PartA',
    './data/priority3PartB',
    './data/priority3PartC',
  ],
};

const normalizeKey = (value) => String(value || '').trim().toLowerCase();

const parseCliArgs = (argv) => {
  let batch = '1';
  let apply = false;
  let offline = false;

  for (const arg of argv.slice(2)) {
    if (arg.startsWith('--batch=')) {
      batch = arg.split('=')[1].trim();
    } else if (arg === '--apply') {
      apply = true;
    } else if (arg === '--dry-run') {
      apply = false;
    } else if (arg === '--offline') {
      offline = true;
    }
  }

  return { batch, apply, offline };
};

const loadBatchEntries = (batchId) => {
  const modules = BATCH_REGISTRY[batchId];
  if (!modules) {
    const known = Object.keys(BATCH_REGISTRY).join(', ');
    throw new Error(`Unknown batch "${batchId}". Available batches: ${known}`);
  }
  return modules.flatMap((relPath) => require(relPath));
};

const validateQuestionCommon = (tuple, kind, ctx, errors) => {
  const [topicName, difficulty, category, questionText] = tuple;
  if (!topicName || !String(topicName).trim()) {
    errors.push(`${ctx} (${kind}): missing topic name`);
  }
  if (!VALID_DIFFICULTIES.has(difficulty)) {
    errors.push(`${ctx} (${kind}): invalid difficulty "${difficulty}"`);
  }
  if (!VALID_CATEGORIES.has(category)) {
    errors.push(`${ctx} (${kind}): invalid category "${category}"`);
  }
  const text = String(questionText || '').trim();
  if (text.length < 8 || text.length > 2000) {
    errors.push(`${ctx} (${kind}): questionText length ${text.length} out of bounds [8..2000]`);
  }
  return text;
};

/**
 * Validates structural schema constraints and checks intra-batch duplicates.
 */
const validateBatchOffline = (entries) => {
  const errors = [];
  const seenSubjectKeys = new Set();
  const seenBatchQuestionKeys = new Set();

  const stats = {
    streamsTouched: new Set(),
    subjectBlocks: 0,
    declaredTopics: 0,
    mcqs: 0,
    texts: 0,
    difficulty: { easy: 0, medium: 0, hard: 0 },
    category: { technical: 0, hr: 0 },
  };

  for (const streamEntry of entries) {
    const streamName = String(streamEntry.streamName || '').trim();
    if (!streamName) {
      errors.push('Stream entry missing streamName');
      continue;
    }
    stats.streamsTouched.add(streamName);

    for (const subj of streamEntry.subjects || []) {
      const subjName = String(subj.name || '').trim();
      if (!subjName) {
        errors.push(`Stream "${streamName}": subject missing name`);
        continue;
      }

      const subjectKey = `${normalizeKey(streamName)}::${normalizeKey(subjName)}`;
      if (seenSubjectKeys.has(subjectKey)) {
        errors.push(`Duplicate subject block in batch: ${streamName} -> ${subjName}`);
      }
      seenSubjectKeys.add(subjectKey);
      stats.subjectBlocks += 1;

      const declaredTopicKeys = new Set();
      for (const topic of subj.topics || []) {
        const topicName = String(topic.name || '').trim();
        if (!topicName) {
          errors.push(`${streamName} -> ${subjName}: topic missing name`);
          continue;
        }
        const tKey = normalizeKey(topicName);
        if (declaredTopicKeys.has(tKey)) {
          errors.push(`${streamName} -> ${subjName}: duplicate declared topic "${topicName}"`);
        }
        declaredTopicKeys.add(tKey);
        stats.declaredTopics += 1;
      }

      (subj.mcqs || []).forEach((q, idx) => {
        const ctx = `${streamName} -> ${subjName} -> MCQ[${idx}]`;
        const qText = validateQuestionCommon(q, 'mcq', ctx, errors);
        const [, difficulty, category, , options, correctIdx] = q;

        if (!Array.isArray(options) || options.length < 2 || options.length > 6) {
          errors.push(`${ctx}: options must be array of 2..6 items`);
        } else {
          const cleanOpts = options.map((opt) => String(opt || '').trim());
          if (cleanOpts.some((opt) => !opt)) {
            errors.push(`${ctx}: contains blank option`);
          }
          if (new Set(cleanOpts.map(normalizeKey)).size !== cleanOpts.length) {
            errors.push(`${ctx}: duplicate option values`);
          }
          if (!Number.isInteger(correctIdx) || correctIdx < 0 || correctIdx >= cleanOpts.length) {
            errors.push(`${ctx}: correctIdx ${correctIdx} out of range`);
          }
        }

        const qKey = normalizeKey(qText);
        if (seenBatchQuestionKeys.has(qKey)) {
          errors.push(`${ctx}: duplicate questionText inside batch -> "${qText.slice(0, 70)}..."`);
        }
        seenBatchQuestionKeys.add(qKey);

        stats.mcqs += 1;
        if (stats.difficulty[difficulty] !== undefined) stats.difficulty[difficulty] += 1;
        if (stats.category[category] !== undefined) stats.category[category] += 1;
      });

      (subj.texts || []).forEach((q, idx) => {
        const ctx = `${streamName} -> ${subjName} -> Text[${idx}]`;
        const qText = validateQuestionCommon(q, 'text', ctx, errors);
        const [, difficulty, category, , refAnswer] = q;

        const cleanRef = String(refAnswer || '').trim();
        if (cleanRef.length < 5) {
          errors.push(`${ctx}: referenceAnswer too short (${cleanRef.length})`);
        }

        const qKey = normalizeKey(qText);
        if (seenBatchQuestionKeys.has(qKey)) {
          errors.push(`${ctx}: duplicate questionText inside batch -> "${qText.slice(0, 70)}..."`);
        }
        seenBatchQuestionKeys.add(qKey);

        stats.texts += 1;
        if (stats.difficulty[difficulty] !== undefined) stats.difficulty[difficulty] += 1;
        if (stats.category[category] !== undefined) stats.category[category] += 1;
      });
    }
  }

  return { errors, stats };
};

/**
 * Reconciles batch against existing DB records without mutating anything.
 */
const reconcileWithDatabase = async (entries) => {
  const [existingStreams, existingSubjects, existingTopics, existingQuestions] = await Promise.all([
    Stream.find({}, '_id name slug').lean(),
    Subject.find({}, '_id name stream').lean(),
    Topic.find({}, '_id name subject stream').lean(),
    Question.find({}, 'subject topic questionText type category difficulty').lean(),
  ]);

  const streamByName = new Map(existingStreams.map((s) => [normalizeKey(s.name), s]));
  const subjectByStreamAndName = new Map(
    existingSubjects.map((s) => [`${s.stream.toString()}::${normalizeKey(s.name)}`, s])
  );
  const topicBySubjectAndName = new Map(
    existingTopics.map((t) => [`${t.subject.toString()}::${normalizeKey(t.name)}`, t])
  );
  const topicsForBatchSubjectKey = new Map();

  for (const subj of existingSubjects) {
    const streamDoc = existingStreams.find((s) => s._id.toString() === subj.stream.toString());
    if (!streamDoc) continue;
    const key = `${normalizeKey(streamDoc.name)}::${normalizeKey(subj.name)}`;
    const set = new Set();
    for (const t of existingTopics) {
      if (t.subject.toString() === subj._id.toString()) {
        set.add(normalizeKey(t.name));
      }
    }
    topicsForBatchSubjectKey.set(key, set);
  }

  const existingQuestionTextSet = new Set(existingQuestions.map((q) => normalizeKey(q.questionText)));
  const existingTripleSet = new Set(
    existingQuestions.map((q) => `${q.subject.toString()}::${q.topic.toString()}::${normalizeKey(q.questionText)}`)
  );

  const resolutionErrors = [];
  const plan = {
    baseline: {
      streams: existingStreams.length,
      subjects: existingSubjects.length,
      topics: existingTopics.length,
      questions: existingQuestions.length,
    },
    perStream: [],
    totals: {
      newSubjects: 0,
      newTopics: 0,
      newMcqs: 0,
      newTexts: 0,
      newQuestions: 0,
      skippedDuplicates: 0,
      difficulty: { easy: 0, medium: 0, hard: 0 },
      category: { technical: 0, hr: 0 },
    },
    subjectOps: [],
    topicSpecs: [],
    questionSpecs: [],
  };

  const streamSummaries = new Map();

  for (const streamEntry of entries) {
    const streamDoc = streamByName.get(normalizeKey(streamEntry.streamName));
    if (!streamDoc) {
      resolutionErrors.push(`Target stream missing in DB: "${streamEntry.streamName}"`);
      continue;
    }

    if (!streamSummaries.has(streamDoc.name)) {
      streamSummaries.set(streamDoc.name, {
        streamName: streamDoc.name,
        existingSubjectsUpdated: 0,
        newSubjects: 0,
        newTopics: 0,
        newQuestions: 0,
        newMcqs: 0,
        newTexts: 0,
        skippedDuplicates: 0,
        hrAdded: 0,
      });
    }
    const streamStat = streamSummaries.get(streamDoc.name);

    for (const subj of streamEntry.subjects || []) {
      const subjName = subj.name.trim();
      const subjMapKey = `${streamDoc._id.toString()}::${normalizeKey(subjName)}`;
      const existingSubj = subjectByStreamAndName.get(subjMapKey);

      if (existingSubj) {
        streamStat.existingSubjectsUpdated += 1;
      } else {
        streamStat.newSubjects += 1;
        plan.totals.newSubjects += 1;
        plan.subjectOps.push({
          streamId: streamDoc._id,
          name: subjName,
          description: String(subj.description || `${subjName} core concepts and interview questions.`).trim(),
        });
      }

      const availableTopics = new Set(
        topicsForBatchSubjectKey.get(`${normalizeKey(streamDoc.name)}::${normalizeKey(subjName)}`) || []
      );

      for (const topic of subj.topics || []) {
        const topicName = topic.name.trim();
        const tKey = normalizeKey(topicName);
        if (!availableTopics.has(tKey)) {
          availableTopics.add(tKey);
          streamStat.newTopics += 1;
          plan.totals.newTopics += 1;
          plan.topicSpecs.push({
            streamId: streamDoc._id,
            subjectName: subjName,
            name: topicName,
            description: String(topic.description || `${topicName} interview topics.`).trim(),
          });
        }
      }

      const enqueueQuestion = (kind, tuple) => {
        const [topicRef, difficulty, category, rawText] = tuple;
        const cleanTopic = topicRef.trim();
        const cleanText = rawText.trim();

        if (!availableTopics.has(normalizeKey(cleanTopic))) {
          resolutionErrors.push(
            `${streamDoc.name} -> ${subjName}: question references unknown topic "${cleanTopic}"`
          );
          return;
        }

        const normText = normalizeKey(cleanText);
        let alreadyExists = existingQuestionTextSet.has(normText);

        if (!alreadyExists && existingSubj) {
          const existingTopic = topicBySubjectAndName.get(
            `${existingSubj._id.toString()}::${normalizeKey(cleanTopic)}`
          );
          if (
            existingTopic &&
            existingTripleSet.has(`${existingSubj._id.toString()}::${existingTopic._id.toString()}::${normText}`)
          ) {
            alreadyExists = true;
          }
        }

        if (alreadyExists) {
          streamStat.skippedDuplicates += 1;
          plan.totals.skippedDuplicates += 1;
          return;
        }

        streamStat.newQuestions += 1;
        plan.totals.newQuestions += 1;
        plan.totals.difficulty[difficulty] += 1;
        plan.totals.category[category] += 1;
        if (category === 'hr') streamStat.hrAdded += 1;

        if (kind === 'mcq') {
          streamStat.newMcqs += 1;
          plan.totals.newMcqs += 1;
          const [, , , , options, correctIdx] = tuple;
          const cleanOptions = options.map((o) => o.trim());
          plan.questionSpecs.push({
            streamId: streamDoc._id,
            subjectName: subjName,
            topicName: cleanTopic,
            type: 'mcq',
            category,
            difficulty,
            questionText: cleanText,
            options: cleanOptions,
            correctAnswer: cleanOptions[correctIdx],
            referenceAnswer: '',
            marks: difficulty === 'hard' ? 2 : 1,
          });
        } else {
          streamStat.newTexts += 1;
          plan.totals.newTexts += 1;
          const [, , , , refAnswer] = tuple;
          plan.questionSpecs.push({
            streamId: streamDoc._id,
            subjectName: subjName,
            topicName: cleanTopic,
            type: 'text',
            category,
            difficulty,
            questionText: cleanText,
            options: [],
            correctAnswer: '',
            referenceAnswer: refAnswer.trim(),
            marks: 5,
          });
        }
      };

      for (const q of subj.mcqs || []) enqueueQuestion('mcq', q);
      for (const q of subj.texts || []) enqueueQuestion('text', q);
    }
  }

  plan.perStream = Array.from(streamSummaries.values());
  return { resolutionErrors, plan };
};

/**
 * Applies insert-only upserts via $setOnInsert so existing admin/seed documents remain untouched.
 */
const applyPlanToDatabase = async (plan) => {
  if (plan.subjectOps.length > 0) {
    const subjBulk = plan.subjectOps.map((s) => ({
      updateOne: {
        filter: { stream: s.streamId, name: s.name },
        update: {
          $setOnInsert: {
            stream: s.streamId,
            name: s.name,
            description: s.description,
            isActive: true,
          },
        },
        upsert: true,
      },
    }));
    await Subject.bulkWrite(subjBulk, { ordered: false });
  }

  const allSubjects = await Subject.find({}, '_id name stream').lean();
  const subjectLookup = new Map(
    allSubjects.map((s) => [`${s.stream.toString()}::${normalizeKey(s.name)}`, s])
  );

  if (plan.topicSpecs.length > 0) {
    const topicBulk = plan.topicSpecs.map((t) => {
      const subjDoc = subjectLookup.get(`${t.streamId.toString()}::${normalizeKey(t.subjectName)}`);
      if (!subjDoc) {
        throw new Error(`Missing resolved subject "${t.subjectName}" during topic insert`);
      }
      return {
        updateOne: {
          filter: { subject: subjDoc._id, name: t.name },
          update: {
            $setOnInsert: {
              stream: t.streamId,
              subject: subjDoc._id,
              name: t.name,
              description: t.description,
              isActive: true,
            },
          },
          upsert: true,
        },
      };
    });
    await Topic.bulkWrite(topicBulk, { ordered: false });
  }

  const allTopics = await Topic.find({}, '_id name subject').lean();
  const topicLookup = new Map(
    allTopics.map((t) => [`${t.subject.toString()}::${normalizeKey(t.name)}`, t])
  );

  let insertedQuestions = 0;
  if (plan.questionSpecs.length > 0) {
    const questionBulk = plan.questionSpecs.map((q) => {
      const subjDoc = subjectLookup.get(`${q.streamId.toString()}::${normalizeKey(q.subjectName)}`);
      if (!subjDoc) {
        throw new Error(`Missing subject "${q.subjectName}" during question insert`);
      }
      const topicDoc = topicLookup.get(`${subjDoc._id.toString()}::${normalizeKey(q.topicName)}`);
      if (!topicDoc) {
        throw new Error(`Missing topic "${q.topicName}" under "${q.subjectName}" during question insert`);
      }

      return {
        updateOne: {
          filter: {
            subject: subjDoc._id,
            topic: topicDoc._id,
            questionText: q.questionText,
          },
          update: {
            $setOnInsert: {
              stream: q.streamId,
              subject: subjDoc._id,
              topic: topicDoc._id,
              type: q.type,
              category: q.category,
              difficulty: q.difficulty,
              questionText: q.questionText,
              options: q.options,
              correctAnswer: q.correctAnswer,
              referenceAnswer: q.referenceAnswer,
              marks: q.marks,
              isActive: true,
            },
          },
          upsert: true,
        },
      };
    });

    const result = await Question.bulkWrite(questionBulk, { ordered: false });
    insertedQuestions = result.upsertedCount || 0;
  }

  const [streams, subjects, topics, questions] = await Promise.all([
    Stream.countDocuments({}),
    Subject.countDocuments({}),
    Topic.countDocuments({}),
    Question.countDocuments({}),
  ]);

  return {
    insertedQuestions,
    postCounts: { streams, subjects, topics, questions },
  };
};

const run = async () => {
  const { batch, apply, offline } = parseCliArgs(process.argv);
  const modeLabel = offline ? 'OFFLINE VALIDATION' : apply ? 'APPLY (INSERT-ONLY)' : 'DRY-RUN (READ-ONLY)';
  console.log(`\n=== INTERVEXA Curriculum Expansion Runner | Batch ${batch} | ${modeLabel} ===\n`);

  const entries = loadBatchEntries(batch);
  const { errors: offlineErrors, stats } = validateBatchOffline(entries);

  console.log('Offline Schema & Duplicate Summary:');
  console.log(
    JSON.stringify(
      {
        streamsTouched: stats.streamsTouched.size,
        subjectBlocks: stats.subjectBlocks,
        declaredTopics: stats.declaredTopics,
        totalQuestionsInBatch: stats.mcqs + stats.texts,
        mcqs: stats.mcqs,
        texts: stats.texts,
        difficulty: stats.difficulty,
        category: stats.category,
      },
      null,
      2
    )
  );

  if (offlineErrors.length > 0) {
    console.error(`\n[ERROR] Found ${offlineErrors.length} offline validation errors:`);
    offlineErrors.slice(0, 25).forEach((err) => console.error(`  - ${err}`));
    process.exitCode = 1;
    return;
  }

  console.log('\n[OK] Offline schema, bounds, options, and intra-batch uniqueness checks passed (0 errors).');

  if (offline) {
    return;
  }

  await connectDB();
  try {
    const { resolutionErrors, plan } = await reconcileWithDatabase(entries);
    if (resolutionErrors.length > 0) {
      console.error(`\n[ERROR] Found ${resolutionErrors.length} DB resolution errors:`);
      resolutionErrors.slice(0, 25).forEach((err) => console.error(`  - ${err}`));
      process.exitCode = 1;
      return;
    }

    console.log('\nCurrent Live DB Baseline:', JSON.stringify(plan.baseline));
    console.log('Planned Per-Stream Additions:');
    console.table(plan.perStream);
    console.log('Batch Totals To Insert:', JSON.stringify(plan.totals, null, 2));

    const projected = {
      streams: plan.baseline.streams,
      subjects: plan.baseline.subjects + plan.totals.newSubjects,
      topics: plan.baseline.topics + plan.totals.newTopics,
      questions: plan.baseline.questions + plan.totals.newQuestions,
    };
    console.log('Projected Post-Batch DB Totals:', JSON.stringify(projected));

    if (!apply) {
      console.log('\n[DRY-RUN COMPLETE] Zero database records were modified. Pass --apply only after approval.\n');
      return;
    }

    const applied = await applyPlanToDatabase(plan);
    console.log('\n[APPLY COMPLETE] Upserted Questions:', applied.insertedQuestions);
    console.log('Verified Live Post-Batch DB Totals:', JSON.stringify(applied.postCounts));
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((err) => {
  console.error('[FATAL] Expansion runner failed:', err.message);
  process.exit(1);
});
