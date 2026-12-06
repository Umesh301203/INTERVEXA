const mongoose = require('mongoose');

const interviewQuestionSnapshotSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ['mcq', 'text'],
      required: true,
    },
    category: {
      type: String,
      enum: ['technical', 'hr'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    topicName: {
      type: String,
      default: '',
    },
    questionText: {
      type: String,
      required: true,
    },
    options: {
      type: [String],
      default: [],
    },
    marks: {
      type: Number,
      required: true,
      min: 1,
    },
    correctAnswer: {
      type: String,
      default: '',
    },
    referenceAnswer: {
      type: String,
      default: '',
    },
    matchType: {
      type: String,
      enum: ['subject', 'resume_matched', 'related_fallback'],
      default: 'subject',
    },
    matchedSkills: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

const interviewAnswerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    selectedOption: {
      type: String,
      default: '',
    },
    textAnswer: {
      type: String,
      default: '',
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    isCorrect: {
      type: Boolean,
      default: false,
    },
    obtainedMarks: {
      type: Number,
      default: 0,
    },
    maxMarks: {
      type: Number,
      default: 0,
    },
    feedback: {
      type: String,
      default: '',
    },
    evaluationDetails: {
      method: { type: String, default: '' },
      matchedKeywords: { type: [String], default: [] },
      missingKeywords: { type: [String], default: [] },
      coverageRatio: { type: Number, default: 0 },
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const interviewSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    interviewType: {
      type: String,
      enum: ['subject', 'resume'],
      default: 'subject',
      index: true,
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      default: null,
    },
    resumeName: {
      type: String,
      default: '',
    },
    resumeAnalysis: {
      extractedSkills: { type: [String], default: [] },
      sectionsFound: { type: [String], default: [] },
      matchedQuestionCount: { type: Number, default: 0 },
      fallbackQuestionCount: { type: Number, default: 0 },
      extractorMethod: { type: String, default: '' },
    },
    stream: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stream',
      required: function () {
        return this.interviewType !== 'resume';
      },
      default: null,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      default: null,
    },
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      default: null,
    },
    category: {
      type: String,
      enum: ['technical', 'hr', 'mixed'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard', 'mixed'],
      required: true,
    },
    mode: {
      type: String,
      enum: ['mcq', 'text'],
      required: true,
    },
    requestedCount: {
      type: Number,
      enum: [5, 10, 15],
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },
    durationSeconds: {
      type: Number,
      required: true,
      min: 60,
    },
    questions: {
      type: [interviewQuestionSnapshotSchema],
      default: [],
    },
    answers: {
      type: [interviewAnswerSchema],
      default: [],
    },
    obtainedMarks: {
      type: Number,
      default: 0,
    },
    totalMarks: {
      type: Number,
      default: 0,
    },
    percentage: {
      type: Number,
      default: 0,
    },
    correctCount: {
      type: Number,
      default: 0,
    },
    incorrectCount: {
      type: Number,
      default: 0,
    },
    unansweredCount: {
      type: Number,
      default: 0,
    },
    timeTakenSeconds: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed'],
      default: 'in_progress',
      index: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    overallFeedback: {
      type: String,
      default: '',
    },
    areasToImprove: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

interviewSchema.index({ student: 1, createdAt: -1 });

const Interview = mongoose.model('Interview', interviewSchema);

module.exports = Interview;
