const mongoose = require('mongoose');

const toSlug = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const streamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Stream name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Stream name must be at least 2 characters long'],
      maxlength: [120, 'Stream name cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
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

streamSchema.pre('validate', function () {
  if (this.name && !this.slug) {
    this.slug = toSlug(this.name);
  }
});

streamSchema.statics.toSlug = toSlug;

const Stream = mongoose.model('Stream', streamSchema);

module.exports = Stream;
