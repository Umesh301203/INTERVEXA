const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: {
        values: ['mcq', 'text'],
        message: 'Question type must be either mcq or text',
      },
      required: [true, 'Question type is required'],
    },
    category: {
      type: String,
      enum: {
        values: ['technical', 'hr'],
        message: 'Category must be either technical or hr',
      },
      default: 'technical',
      required: [true, 'Category is required'],
    },
    difficulty: {
      type: String,
      enum: {
        values: ['easy', 'medium', 'hard'],
        message: 'Difficulty must be easy, medium, or hard',
      },
      default: 'medium',
      required: [true, 'Difficulty is required'],
    },
    stream: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stream',
      required: [true, 'Stream reference is required'],
      index: true,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: [true, 'Subject reference is required'],
      index: true,
    },
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: [true, 'Topic reference is required'],
      index: true,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
      minlength: [8, 'Question text must be at least 8 characters long'],
      maxlength: [2000, 'Question text cannot exceed 2000 characters'],
    },
    options: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          if (this.type === 'mcq') {
            return (
              Array.isArray(arr) &&
              arr.length >= 2 &&
              arr.length <= 6 &&
              arr.every((opt) => typeof opt === 'string' && opt.trim().length > 0)
            );
          }
          return true;
        },
        message: 'MCQ questions must have between 2 and 6 non-empty options',
      },
    },
    correctAnswer: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: function (val) {
          if (this.type === 'mcq') {
            return Boolean(val) && Array.isArray(this.options) && this.options.includes(val);
          }
          return true;
        },
        message: 'Correct answer must match one of the MCQ options',
      },
    },
    referenceAnswer: {
      type: String,
      trim: true,
      maxlength: [4000, 'Reference answer cannot exceed 4000 characters'],
      default: '',
      validate: {
        validator: function (val) {
          if (this.type === 'text') {
            return typeof val === 'string' && val.trim().length >= 5;
          }
          return true;
        },
        message: 'Text questions must include a reference answer',
      },
    },
    marks: {
      type: Number,
      default: 1,
      min: [1, 'Marks must be at least 1'],
      max: [100, 'Marks cannot exceed 100'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

questionSchema.index({ subject: 1, topic: 1, questionText: 1 }, { unique: true });
questionSchema.index({ stream: 1, subject: 1, topic: 1, category: 1, difficulty: 1 });

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
