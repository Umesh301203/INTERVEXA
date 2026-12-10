const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  countWords,
  extractMeaningfulKeywords,
  evaluateMcqAnswer,
  evaluateTextAnswer,
  evaluateInterviewAttempt,
} = require('../utils/evaluator');

describe('evaluator utility (pure rule-based logic)', () => {
  it('countWords counts whitespace-separated tokens cleanly', () => {
    assert.equal(countWords(''), 0);
    assert.equal(countWords('   '), 0);
    assert.equal(countWords('Node.js uses an event loop'), 5);
  });

  it('extractMeaningfulKeywords filters stopwords while keeping short domain terms', () => {
    const keywords = extractMeaningfulKeywords(
      'SQL uses ACID properties and an API for fast DB access'
    );
    assert.ok(keywords.includes('sql'));
    assert.ok(keywords.includes('acid'));
    assert.ok(keywords.includes('api'));
    assert.ok(keywords.includes('db'));
    assert.ok(!keywords.includes('and'));
    assert.ok(!keywords.includes('for'));
  });

  it('evaluateMcqAnswer awards full marks on exact match, zero on wrong or blank', () => {
    const q = {
      marks: 2,
      correctAnswer: 'Third Normal Form',
      topicName: 'Normalization',
    };

    const exact = evaluateMcqAnswer(q, '  Third Normal Form  ');
    assert.equal(exact.isCorrect, true);
    assert.equal(exact.obtainedMarks, 2);
    assert.equal(exact.evaluationDetails.method, 'exact-match');

    const wrong = evaluateMcqAnswer(q, 'First Normal Form');
    assert.equal(wrong.isCorrect, false);
    assert.equal(wrong.obtainedMarks, 0);

    const blank = evaluateMcqAnswer(q, '');
    assert.equal(blank.isCorrect, false);
    assert.equal(blank.obtainedMarks, 0);
  });

  it('evaluateTextAnswer handles empty answers, strong answers, and anti-gaming caps', () => {
    const q = {
      marks: 5,
      referenceAnswer:
        'Database indexing uses B-Tree data structures to speed up read queries while adding write overhead and extra storage maintenance during inserts and updates.',
    };

    const blank = evaluateTextAnswer(q, '   ');
    assert.equal(blank.wordCount, 0);
    assert.equal(blank.obtainedMarks, 0);
    assert.equal(blank.evaluationDetails.method, 'rule-based');

    const singleKeyword = evaluateTextAnswer(q, 'indexing');
    assert.ok(singleKeyword.obtainedMarks <= 1, 'Single-keyword response must remain capped');

    const strong = evaluateTextAnswer(
      q,
      'Database indexing uses B-Tree structures to accelerate read queries in logarithmic time, while introducing write overhead and additional storage maintenance when documents are inserted or updated.'
    );
    assert.equal(strong.isCorrect, true);
    assert.ok(strong.obtainedMarks >= 3.5);
    assert.ok(strong.evaluationDetails.coverageRatio >= 0.6);
    assert.ok(strong.evaluationDetails.matchedKeywords.length >= 5);
  });

  it('evaluateInterviewAttempt aggregates MCQ and unanswered questions accurately', () => {
    const mockInterview = {
      mode: 'mcq',
      questions: [
        { question: 'q1', type: 'mcq', marks: 2, correctAnswer: 'A', topicName: 'Topic 1' },
        { question: 'q2', type: 'mcq', marks: 2, correctAnswer: 'B', topicName: 'Topic 2' },
        { question: 'q3', type: 'mcq', marks: 2, correctAnswer: 'C', topicName: 'Topic 3' },
      ],
      answers: [
        { question: 'q1', selectedOption: 'A' },
        { question: 'q2', selectedOption: 'D' },
      ],
    };

    const summary = evaluateInterviewAttempt(mockInterview);
    assert.equal(summary.obtainedMarks, 2);
    assert.equal(summary.totalMarks, 6);
    assert.equal(summary.correctCount, 1);
    assert.equal(summary.incorrectCount, 1);
    assert.equal(summary.unansweredCount, 1);
    assert.equal(summary.percentage, 33.3);
    assert.ok(summary.areasToImprove.includes('Topic 2'));
    assert.ok(summary.areasToImprove.includes('Topic 3'));
  });
});
