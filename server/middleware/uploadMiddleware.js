const crypto = require('crypto');
const path = require('path');
const multer = require('multer');
const { ensureUploadDir } = require('../utils/resumeStorage');
const {
  ALLOWED_AVATAR_EXTENSIONS,
  ensureAvatarUploadDir,
} = require('../utils/avatarStorage');

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Map([
  ['application/pdf', ['.pdf']],
  ['application/msword', ['.doc']],
  [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ['.docx'],
  ],
]);

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      const dir = ensureUploadDir();
      cb(null, dir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(String(file.originalname || '')).toLowerCase();
    const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.bin';
    cb(null, `${crypto.randomUUID()}${safeExt}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(String(file.originalname || '')).toLowerCase();
  const mime = String(file.mimetype || '').toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    const err = new Error('Only PDF, DOC, and DOCX files are allowed.');
    err.statusCode = 400;
    return cb(err);
  }

  const validExtsForMime = ALLOWED_MIME_TYPES.get(mime);
  if (!validExtsForMime || !validExtsForMime.includes(ext)) {
    const err = new Error('Invalid file MIME type. Please upload a valid PDF, DOC, or DOCX resume.');
    err.statusCode = 400;
    return cb(err);
  }

  return cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_RESUME_SIZE_BYTES,
    files: 1,
  },
});

const createMulterErrorResponder = (sizeMessage, fallbackMessage) => (
  handler
) => (req, res, next) => {
  handler(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: sizeMessage,
        });
      }
      return res.status(400).json({
        success: false,
        message: err.message || 'File upload failed.',
      });
    }

    return res.status(err.statusCode || 400).json({
      success: false,
      message: err.message || fallbackMessage,
    });
  });
};

const uploadResumeMiddleware = createMulterErrorResponder(
  'File size exceeds the 5 MB limit.',
  'Invalid resume upload.'
)(upload.single('resume'));

const ALLOWED_AVATAR_MIME_TYPES = new Map([
  ['image/jpeg', ['.jpg', '.jpeg']],
  ['image/jpg', ['.jpg', '.jpeg']],
  ['image/png', ['.png']],
  ['image/webp', ['.webp']],
]);

const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      const dir = ensureAvatarUploadDir();
      cb(null, dir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(String(file.originalname || '')).toLowerCase();
    const safeExt = ALLOWED_AVATAR_EXTENSIONS.has(ext) ? ext : '.bin';
    cb(null, `${crypto.randomUUID()}${safeExt}`);
  },
});

const avatarFileFilter = (req, file, cb) => {
  const ext = path.extname(String(file.originalname || '')).toLowerCase();
  const mime = String(file.mimetype || '').toLowerCase();

  if (!ALLOWED_AVATAR_EXTENSIONS.has(ext)) {
    const err = new Error('Only JPG, PNG, and WebP images are allowed.');
    err.statusCode = 400;
    return cb(err);
  }

  const validExtsForMime = ALLOWED_AVATAR_MIME_TYPES.get(mime);
  if (!validExtsForMime || !validExtsForMime.includes(ext)) {
    const err = new Error(
      'Invalid image MIME type. Please upload a valid JPG, PNG, or WebP image.'
    );
    err.statusCode = 400;
    return cb(err);
  }

  return cb(null, true);
};

const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter: avatarFileFilter,
  limits: {
    fileSize: MAX_AVATAR_SIZE_BYTES,
    files: 1,
  },
});

const uploadAvatarMiddleware = createMulterErrorResponder(
  'Image size exceeds the 5 MB limit.',
  'Invalid profile picture upload.'
)(uploadAvatar.single('avatar'));

module.exports = {
  uploadResumeMiddleware,
  uploadAvatarMiddleware,
  MAX_RESUME_SIZE_BYTES,
  MAX_AVATAR_SIZE_BYTES,
};
