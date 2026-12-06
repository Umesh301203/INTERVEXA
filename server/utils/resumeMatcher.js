const Stream = require('../models/Stream');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const { SKILL_CATALOG } = require('./resumeExtractor');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildBoundaryRegex = (term) =>
  new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(term.toLowerCase())}(?=$|[^a-z0-9])`, 'i');

const SKILL_LOOKUP = new Map(
  SKILL_CATALOG.map((item) => [
    item.name,
    {
      name: item.name,
      domains: item.domains,
      regexes: item.aliases.map(buildBoundaryRegex),
    },
  ])
);

const HR_EXPERIENCE_KEYWORDS = [
  'project',
  'team',
  'bug',
  'code review',
  'feedback',
  'deadline',
  'conflict',
  'challenge',
  'mistake',
  'leadership',
  'agile',
  'sprint',
  'stakeholder',
  'communication',
];

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/**
 * Scores a single question from the MongoDB bank against extracted resume signals.
 * Never invents fake questions or modifies database records.
 */
const scoreQuestionForResume = (question, resumeProfile) => {
  const subjectName = question.subject?.name || '';
  const topicName = question.topic?.name || '';
  const streamName = question.stream?.name || '';
  const qText = question.questionText || '';
  const refText = question.referenceAnswer || '';

  const structuralText = `${subjectName} ${topicName}`.toLowerCase();
  const bodyText = `${qText} ${refText}`.toLowerCase();
  const fullQuestionText = `${streamName} ${structuralText} ${bodyText}`;

  const prioritySkillSet = new Set(resumeProfile.projectOrExperienceSkills || []);
  const matchedSkills = [];
  let score = 0;

  for (const skillName of resumeProfile.detectedSkills || []) {
    const skillDef = SKILL_LOOKUP.get(skillName);
    if (!skillDef) continue;

    const hitsStructural = skillDef.regexes.some((rx) => rx.test(structuralText));
    const hitsQuestion = skillDef.regexes.some((rx) => rx.test(qText));
    const hitsReference = skillDef.regexes.some((rx) => rx.test(refText));
    const domainHit = skillDef.domains.some(
      (d) =>
        subjectName.toLowerCase().includes(d.toLowerCase()) ||
        streamName.toLowerCase().includes(d.toLowerCase())
    );

    if (hitsStructural || hitsQuestion || hitsReference || domainHit) {
      matchedSkills.push(skillName);
      if (hitsStructural) score += 12;
      if (hitsQuestion) score += 10;
      if (hitsReference) score += 5;
      if (domainHit) score += 6;
      if (prioritySkillSet.has(skillName)) score += 3;
    }
  }

  // Domain hint bonus for closely related questions in the student's tech/domain streams
  const domainMatches = (resumeProfile.domainHints || []).filter(
    (d) =>
      subjectName.toLowerCase().includes(d.toLowerCase()) ||
      streamName.toLowerCase().includes(d.toLowerCase())
  );
  if (domainMatches.length > 0) {
    score += 4;
  }

  // Meaningful project/experience/certification keyword overlap
  let keywordHits = 0;
  for (const kw of resumeProfile.keywords || []) {
    if (kw.length < 4) continue;
    if (fullQuestionText.includes(kw)) {
      keywordHits += 1;
      if (keywordHits <= 4) score += 2.5;
    }
  }

  // For HR questions, boost ones relevant to projects/experience/teamwork if the resume includes them
  let hrContextualHit = false;
  if (question.category === 'hr' && resumeProfile.hasProjectsOrExperience) {
    const qLower = qText.toLowerCase();
    if (HR_EXPERIENCE_KEYWORDS.some((term) => qLower.includes(term))) {
      hrContextualHit = true;
      score += 7;
    }
  }

  const isResumeMatched =
    matchedSkills.length > 0 || keywordHits >= 2 || hrContextualHit;

  const isCloselyRelated = !isResumeMatched && (domainMatches.length > 0 || keywordHits >= 1);

  return {
    question,
    score,
    matchedSkills,
    primarySkill: matchedSkills[0] || null,
    matchType: isResumeMatched ? 'resume_matched' : 'related_fallback',
    isCloselyRelated,
  };
};

/**
 * Picks up to `limit` matched items using round-robin diversity across matched skills
 * so multi-skill resumes get well-rounded coverage instead of one subject dominating.
 */
const selectDiverseMatched = (scoredMatched, limit) => {
  if (scoredMatched.length <= limit) return [...scoredMatched];

  // Group by primary matched skill, keeping each bucket sorted by score desc (+ slight shuffle among equal scores)
  const buckets = new Map();
  const sorted = [...scoredMatched].sort((a, b) => b.score - a.score);

  for (const item of sorted) {
    const key = item.primarySkill || '__general__';
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }

  const keys = Array.from(buckets.keys());
  const selected = [];
  const usedIds = new Set();

  let addedInRound = true;
  while (selected.length < limit && addedInRound) {
    addedInRound = false;
    for (const key of keys) {
      if (selected.length >= limit) break;
      const list = buckets.get(key);
      while (list.length > 0) {
        const candidate = list.shift();
        const qid = candidate.question._id.toString();
        if (!usedIds.has(qid)) {
          usedIds.add(qid);
          selected.push(candidate);
          addedInRound = true;
          break;
        }
      }
    }
  }

  return selected;
};

/**
 * Fetches active questions matching category/difficulty/mode and selects resume-relevant ones.
 */
const selectResumeInterviewQuestions = async ({
  resumeProfile,
  category,
  difficulty,
  mode,
  questionCount = 5,
}) => {
  const [activeStreamIds, activeSubjectIds, activeTopicIds] = await Promise.all([
    Stream.find({ isActive: true }).distinct('_id'),
    Subject.find({ isActive: true }).distinct('_id'),
    Topic.find({ isActive: true }).distinct('_id'),
  ]);

  const filter = {
    isActive: true,
    type: mode,
    stream: { $in: activeStreamIds },
    subject: { $in: activeSubjectIds },
    topic: { $in: activeTopicIds },
  };

  if (category === 'technical' || category === 'hr') {
    filter.category = category;
  } else {
    filter.category = { $in: ['technical', 'hr'] };
  }

  if (difficulty && difficulty !== 'mixed') {
    filter.difficulty = difficulty;
  }

  const pool = await Question.find(filter)
    .populate('stream', 'name')
    .populate('subject', 'name')
    .populate('topic', 'name')
    .lean();

  const totalAvailable = pool.length;
  if (totalAvailable === 0) {
    return {
      totalAvailable: 0,
      totalMatchedAvailable: 0,
      selected: [],
      matchedCount: 0,
      fallbackCount: 0,
    };
  }

  const scoredPool = shuffleArray(pool).map((q) =>
    scoreQuestionForResume(q, resumeProfile)
  );

  const matchedAll = scoredPool
    .filter((entry) => entry.matchType === 'resume_matched')
    .sort((a, b) => b.score - a.score);

  const closelyRelatedFallback = scoredPool
    .filter((entry) => entry.matchType === 'related_fallback' && entry.isCloselyRelated)
    .sort((a, b) => b.score - a.score);

  const generalFallback = scoredPool.filter(
    (entry) => entry.matchType === 'related_fallback' && !entry.isCloselyRelated
  );

  const pickFromCandidates = (targetCount) => {
    let chosen = [];

    if (category === 'mixed') {
      const targetHr = Math.max(1, Math.round(targetCount * 0.3));
      const targetTech = Math.max(1, targetCount - targetHr);

      const techMatched = matchedAll.filter((m) => m.question.category === 'technical');
      const hrMatched = matchedAll.filter((m) => m.question.category === 'hr');

      chosen.push(...selectDiverseMatched(techMatched, targetTech));
      chosen.push(...selectDiverseMatched(hrMatched, targetHr));

      const chosenIds = new Set(chosen.map((c) => c.question._id.toString()));

      // Top up remaining slots from matched questions first
      if (chosen.length < targetCount) {
        const remainingMatched = matchedAll.filter(
          (m) => !chosenIds.has(m.question._id.toString())
        );
        for (const item of selectDiverseMatched(
          remainingMatched,
          targetCount - chosen.length
        )) {
          chosen.push(item);
          chosenIds.add(item.question._id.toString());
        }
      }

      // Ensure at least some HR presence in Mixed if HR fallback exists and no HR was matched
      if (chosen.length < targetCount && !chosen.some((c) => c.question.category === 'hr')) {
        const hrFallback = [...closelyRelatedFallback, ...generalFallback].find(
          (f) => f.question.category === 'hr' && !chosenIds.has(f.question._id.toString())
        );
        if (hrFallback) {
          chosen.push(hrFallback);
          chosenIds.add(hrFallback.question._id.toString());
        }
      }

      // Fill any remaining slots with closely related then general fallback
      for (const item of [...closelyRelatedFallback, ...generalFallback]) {
        if (chosen.length >= targetCount) break;
        const qid = item.question._id.toString();
        if (!chosenIds.has(qid)) {
          chosen.push(item);
          chosenIds.add(qid);
        }
      }
    } else {
      chosen = selectDiverseMatched(matchedAll, targetCount);
      const chosenIds = new Set(chosen.map((c) => c.question._id.toString()));

      for (const item of [...closelyRelatedFallback, ...generalFallback]) {
        if (chosen.length >= targetCount) break;
        const qid = item.question._id.toString();
        if (!chosenIds.has(qid)) {
          chosen.push(item);
          chosenIds.add(qid);
        }
      }
    }

    return chosen;
  };

  const selected =
    totalAvailable >= questionCount ? pickFromCandidates(questionCount) : [];

  // Preview estimates for requested count or general availability
  const matchedCount = selected.filter((s) => s.matchType === 'resume_matched').length;
  const fallbackCount = selected.filter((s) => s.matchType !== 'resume_matched').length;

  return {
    totalAvailable,
    totalMatchedAvailable: matchedAll.length,
    selected,
    matchedCount,
    fallbackCount,
  };
};

/**
 * Pure, deterministic subject recommendation helper.
 * Separated from DB queries so it can be unit-tested offline or driven by live MongoDB data.
 */
const rankSubjectsForResume = (resumeProfile, catalogSubjects) => {
  const detectedSkills = Array.isArray(resumeProfile?.detectedSkills)
    ? resumeProfile.detectedSkills
    : [];
  if (detectedSkills.length === 0 || !Array.isArray(catalogSubjects)) {
    return [];
  }

  const prioritySkillSet = new Set(
    resumeProfile?.projectOrExperienceSkills || []
  );

  const recommendations = [];

  for (const subj of catalogSubjects) {
    const mcqCount = Number(subj.mcqCount) || 0;
    const textCount = Number(subj.textCount) || 0;
    const totalCount = mcqCount + textCount;
    if (totalCount <= 0) continue;

    const subjectName = String(subj.name || '');
    const subjectDesc = String(subj.description || '');
    const streamName = String(subj.streamName || '');
    const topicNames = Array.isArray(subj.topicNames) ? subj.topicNames : [];

    const subjectNameLower = subjectName.toLowerCase();
    const topicsTextLower = topicNames.join(' ').toLowerCase();
    const descLower = subjectDesc.toLowerCase();
    const streamLower = streamName.toLowerCase();

    const matchedSkills = [];
    let score = 0;
    let directSubjectOrTopicHit = false;

    for (const skillName of detectedSkills) {
      const skillDef = SKILL_LOOKUP.get(skillName);
      if (!skillDef) continue;

      const hitsSubject =
        skillDef.regexes.some((rx) => rx.test(subjectName)) ||
        skillDef.domains.some((d) => subjectNameLower === d.toLowerCase());
      const hitsTopic = skillDef.regexes.some((rx) => rx.test(topicsTextLower));
      const hitsDomain = skillDef.domains.some(
        (d) =>
          subjectNameLower.includes(d.toLowerCase()) ||
          streamLower.includes(d.toLowerCase())
      );
      const hitsDescription = skillDef.regexes.some((rx) => rx.test(descLower));

      if (hitsSubject || hitsTopic || hitsDomain || hitsDescription) {
        matchedSkills.push(skillName);
        if (hitsSubject) {
          score += 12;
          directSubjectOrTopicHit = true;
        } else if (hitsTopic) {
          score += 9;
          directSubjectOrTopicHit = true;
        } else if (hitsDomain) {
          score += 7;
        } else if (hitsDescription) {
          score += 5;
        }

        if (prioritySkillSet.has(skillName)) {
          score += 2;
        }
      }
    }

    // Drop weak/irrelevant matches cleanly
    if (matchedSkills.length === 0 || score < 7) {
      continue;
    }

    const isStrongMatch =
      matchedSkills.length >= 2 || (directSubjectOrTopicHit && score >= 12);
    const matchLabel = isStrongMatch ? 'Strong Match' : 'Related Match';

    recommendations.push({
      subjectId: subj._id,
      subjectName,
      streamId: subj.streamId,
      streamName,
      categories: Array.isArray(subj.categories) ? subj.categories : [],
      matchedSkills,
      mcqCount,
      textCount,
      totalCount,
      matchLabel,
      score,
    });
  }

  recommendations.sort((a, b) => {
    if (a.matchLabel !== b.matchLabel) {
      return a.matchLabel === 'Strong Match' ? -1 : 1;
    }
    if (b.score !== a.score) return b.score - a.score;
    if (b.matchedSkills.length !== a.matchedSkills.length) {
      return b.matchedSkills.length - a.matchedSkills.length;
    }
    return b.totalCount - a.totalCount;
  });

  return recommendations.slice(0, 8);
};

/**
 * Recommends eligible active subjects from MongoDB matching extracted resume skills,
 * calculating live MCQ, Text, and Total question counts via aggregation.
 */
const recommendSubjectsForResume = async (resumeProfile) => {
  if (!resumeProfile?.detectedSkills?.length) {
    return [];
  }

  const activeStreams = await Stream.find({ isActive: true })
    .select('name')
    .lean();
  if (activeStreams.length === 0) return [];

  const streamMap = new Map(activeStreams.map((s) => [s._id.toString(), s.name]));
  const activeStreamIds = activeStreams.map((s) => s._id);

  const activeSubjects = await Subject.find({
    isActive: true,
    stream: { $in: activeStreamIds },
  })
    .select('name description stream')
    .lean();
  if (activeSubjects.length === 0) return [];

  const activeSubjectIds = activeSubjects.map((s) => s._id);

  const [activeTopics, questionCounts] = await Promise.all([
    Topic.find({ isActive: true, subject: { $in: activeSubjectIds } })
      .select('name subject')
      .lean(),
    Question.aggregate([
      {
        $match: {
          isActive: true,
          stream: { $in: activeStreamIds },
          subject: { $in: activeSubjectIds },
        },
      },
      {
        $lookup: {
          from: 'topics',
          localField: 'topic',
          foreignField: '_id',
          as: 'topicDoc',
        },
      },
      { $unwind: '$topicDoc' },
      { $match: { 'topicDoc.isActive': true } },
      {
        $group: {
          _id: { subject: '$subject', type: '$type' },
          count: { $sum: 1 },
          categories: { $addToSet: '$category' },
        },
      },
    ]),
  ]);

  const topicsBySubject = new Map();
  for (const t of activeTopics) {
    const key = t.subject.toString();
    if (!topicsBySubject.has(key)) topicsBySubject.set(key, []);
    topicsBySubject.get(key).push(t.name);
  }

  const statsBySubject = new Map();
  for (const row of questionCounts) {
    const subId = row._id.subject.toString();
    if (!statsBySubject.has(subId)) {
      statsBySubject.set(subId, { mcqCount: 0, textCount: 0, categories: new Set() });
    }
    const stat = statsBySubject.get(subId);
    if (row._id.type === 'mcq') stat.mcqCount = row.count;
    if (row._id.type === 'text') stat.textCount = row.count;
    for (const cat of row.categories || []) {
      stat.categories.add(cat);
    }
  }

  const catalogSubjects = activeSubjects.map((subj) => {
    const subKey = subj._id.toString();
    const stat = statsBySubject.get(subKey) || {
      mcqCount: 0,
      textCount: 0,
      categories: new Set(),
    };
    return {
      _id: subj._id,
      name: subj.name,
      description: subj.description || '',
      streamId: subj.stream,
      streamName: streamMap.get(subj.stream.toString()) || '',
      topicNames: topicsBySubject.get(subKey) || [],
      mcqCount: stat.mcqCount,
      textCount: stat.textCount,
      categories: Array.from(stat.categories).sort(),
    };
  });

  return rankSubjectsForResume(resumeProfile, catalogSubjects);
};

module.exports = {
  scoreQuestionForResume,
  selectResumeInterviewQuestions,
  rankSubjectsForResume,
  recommendSubjectsForResume,
};
