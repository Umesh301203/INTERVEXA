const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  scoreQuestionForResume,
  rankSubjectsForResume,
} = require('../utils/resumeMatcher');

describe('resumeMatcher utility (pure question & subject scoring)', () => {
  const sampleProfile = {
    detectedSkills: ['React.js', 'Node.js', 'MongoDB'],
    projectOrExperienceSkills: ['React.js', 'MongoDB'],
    domainHints: ['Web Development'],
    keywords: ['authentication', 'rest'],
    hasProjectsOrExperience: true,
  };

  it('scoreQuestionForResume marks skill matches as resume_matched with expected priority weights', () => {
    const matchedQ = {
      _id: 'q101',
      stream: { name: 'IT & Computer Science' },
      subject: { name: 'React.js Frontend' },
      topic: { name: 'Hooks & State' },
      category: 'technical',
      questionText: 'How does useEffect cleanup prevent memory leaks in React applications?',
      referenceAnswer: 'Return a cleanup function to cancel subscriptions and timers.',
    };

    const res = scoreQuestionForResume(matchedQ, sampleProfile);
    assert.equal(res.matchType, 'resume_matched');
    assert.ok(res.matchedSkills.includes('React.js'));
    assert.equal(res.primarySkill, 'React.js');
    assert.ok(res.score >= 25);
  });

  it('scoreQuestionForResume assigns related_fallback cleanly for unrelated topics', () => {
    const unrelatedQ = {
      _id: 'q102',
      stream: { name: 'Civil Engineering' },
      subject: { name: 'Structural Mechanics' },
      topic: { name: 'Bending Moments' },
      category: 'technical',
      questionText: 'Explain shear force diagrams for cantilever beams.',
      referenceAnswer: 'Compute reactions and integrate distributed load along the span.',
    };

    const res = scoreQuestionForResume(unrelatedQ, sampleProfile);
    assert.equal(res.matchType, 'related_fallback');
    assert.equal(res.matchedSkills.length, 0);
  });

  it('rankSubjectsForResume ranks Strong Match before Related Match and drops weak scores', () => {
    const catalogSubjects = [
      {
        _id: 'sub1',
        name: 'React & Modern Frontend',
        description: 'React hooks, router, and REST integration',
        streamId: 'str1',
        streamName: 'IT & Computer Science',
        topicNames: ['React State', 'Hooks'],
        mcqCount: 10,
        textCount: 5,
        categories: ['technical'],
      },
      {
        _id: 'sub2',
        name: 'Database Systems',
        description: 'Document storage and indexing concepts',
        streamId: 'str1',
        streamName: 'IT & Computer Science',
        topicNames: ['MongoDB Indexing'],
        mcqCount: 6,
        textCount: 2,
        categories: ['technical'],
      },
      {
        _id: 'sub3',
        name: 'Thermodynamics',
        description: 'Heat transfer and entropy cycles',
        streamId: 'str2',
        streamName: 'Mechanical Engineering',
        topicNames: ['Carnot Cycle'],
        mcqCount: 8,
        textCount: 4,
        categories: ['technical'],
      },
    ];

    const ranked = rankSubjectsForResume(sampleProfile, catalogSubjects);
    assert.equal(ranked.length, 2);
    assert.equal(ranked[0].subjectName, 'React & Modern Frontend');
    assert.equal(ranked[0].matchLabel, 'Strong Match');
    assert.equal(ranked[1].subjectName, 'Database Systems');
    assert.equal(ranked[1].matchLabel, 'Related Match');
    assert.ok(!ranked.some((r) => r.subjectName === 'Thermodynamics'));
  });
});
