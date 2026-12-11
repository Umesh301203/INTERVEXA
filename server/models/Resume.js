const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    originalName: {
      type: String,
      required: [true, 'Original filename is required'],
      trim: true,
      maxlength: [255, 'Filename cannot exceed 255 characters'],
    },
    storedName: {
      type: String,
      required: [true, 'Stored filename is required'],
      unique: true,
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      enum: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ],
    },
    extension: {
      type: String,
      required: true,
      enum: ['.pdf', '.doc', '.docx'],
    },
    sizeBytes: {
      type: Number,
      required: true,
      min: 1,
      max: 5 * 1024 * 1024,
    },
    storageDriver: {
      type: String,
      enum: ['local', 'cloud'],
      default: 'local',
    },
    cloudPublicId: {
      type: String,
      trim: true,
      default: '',
    },
    cloudResourceType: {
      type: String,
      trim: true,
      default: '',
    },
    cloudDeliveryType: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: false,
      index: true,
    },
    extractionStatus: {
      type: String,
      enum: ['pending', 'ready', 'failed'],
      default: 'pending',
    },
    extractionError: {
      code: { type: String, default: '' },
      message: { type: String, default: '' },
    },
    extractedSummary: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

resumeSchema.index({ student: 1, isActive: 1, createdAt: -1 });

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;
