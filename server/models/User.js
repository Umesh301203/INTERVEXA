const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false,
    },

    role: {
      type: String,
      enum: {
        values: ['student', 'admin'],
        message: 'Role must be either student or admin',
      },
      default: 'student',
    },

    education: {
      type: String,
      trim: true,
      default: '',
    },

    stream: {
      type: String,
      trim: true,
      default: '',
    },

    course: {
      type: String,
      trim: true,
      default: '',
    },

    college: {
      type: String,
      trim: true,
      maxlength: [150, 'College name cannot exceed 150 characters'],
      default: '',
    },

    skills: {
      type: [String],
      default: [],
    },

    profilePicture: {
      type: String,
      trim: true,
      default: '',
    },

    profilePicturePublicId: {
      type: String,
      trim: true,
      default: '',
    },

    onboardingStatus: {
      type: String,
      enum: {
        values: ['pending', 'completed', 'skipped'],
        message: 'Onboarding status must be pending, completed, or skipped',
      },
      default: 'completed',
    },

    onboardingUpdatedAt: {
      type: Date,
      default: null,
    },

    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordExpires: {
      type: Date,
      select: false,
    },

    passwordChangedAt: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
