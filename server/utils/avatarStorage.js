const fs = require('fs');
const path = require('path');

const AVATAR_UPLOAD_ROOT = path.resolve(__dirname, '..', 'uploads', 'avatars');
const AVATAR_PUBLIC_PREFIX = '/api/uploads/avatars';

const ALLOWED_AVATAR_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const AVATAR_MIME_BY_EXTENSION = new Map([
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
]);

const ensureAvatarUploadDir = () => {
  if (!fs.existsSync(AVATAR_UPLOAD_ROOT)) {
    fs.mkdirSync(AVATAR_UPLOAD_ROOT, { recursive: true });
  }
  return AVATAR_UPLOAD_ROOT;
};

/**
 * Resolves a stored avatar filename safely within AVATAR_UPLOAD_ROOT,
 * preventing path traversal and rejecting unsupported extensions.
 */
const resolveSafeAvatarPath = (storedName) => {
  const safeBase = path.basename(String(storedName || ''));
  if (!safeBase || safeBase !== String(storedName || '') || safeBase.startsWith('.')) {
    return null;
  }

  const ext = path.extname(safeBase).toLowerCase();
  if (!ALLOWED_AVATAR_EXTENSIONS.has(ext)) {
    return null;
  }

  const resolved = path.resolve(AVATAR_UPLOAD_ROOT, safeBase);
  if (!resolved.startsWith(`${AVATAR_UPLOAD_ROOT}${path.sep}`)) {
    return null;
  }

  return resolved;
};

const extractAvatarFilenameFromUrl = (profilePictureUrl) => {
  const raw = String(profilePictureUrl || '').trim();
  if (!raw || !raw.startsWith(`${AVATAR_PUBLIC_PREFIX}/`)) {
    return null;
  }

  const remainder = raw.slice(AVATAR_PUBLIC_PREFIX.length + 1);
  if (!remainder || remainder.includes('/') || remainder.includes('\\')) {
    return null;
  }

  return resolveSafeAvatarPath(remainder) ? remainder : null;
};

const deleteStoredAvatarFile = (storedNameOrUrl) => {
  const raw = String(storedNameOrUrl || '').trim();
  if (!raw) return false;

  const filename = raw.startsWith(`${AVATAR_PUBLIC_PREFIX}/`)
    ? extractAvatarFilenameFromUrl(raw)
    : raw;

  if (!filename) return false;

  const safePath = resolveSafeAvatarPath(filename);
  if (safePath && fs.existsSync(safePath)) {
    fs.unlinkSync(safePath);
    return true;
  }
  return false;
};

const getAvatarMimeType = (filenameOrExt) => {
  const ext = filenameOrExt.startsWith('.')
    ? filenameOrExt.toLowerCase()
    : path.extname(String(filenameOrExt || '')).toLowerCase();
  return AVATAR_MIME_BY_EXTENSION.get(ext) || 'application/octet-stream';
};

const matchesImageMagicBytes = (header, bytesRead, expectedExt) => {
  if (!header || bytesRead < 3) return false;

  const ext = String(expectedExt || '').toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') {
    return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  }

  if (ext === '.png') {
    return (
      bytesRead >= 8 &&
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4e &&
      header[3] === 0x47 &&
      header[4] === 0x0d &&
      header[5] === 0x0a &&
      header[6] === 0x1a &&
      header[7] === 0x0a
    );
  }

  if (ext === '.webp') {
    return (
      bytesRead >= 12 &&
      header.toString('ascii', 0, 4) === 'RIFF' &&
      header.toString('ascii', 8, 12) === 'WEBP'
    );
  }

  return false;
};

/**
 * Verifies an in-memory uploaded image Buffer header matches the claimed extension.
 */
const verifyImageMagicBytesFromBuffer = (buffer, expectedExt) => {
  if (!Buffer.isBuffer(buffer) || buffer.length < 3) return false;
  return matchesImageMagicBytes(buffer, Math.min(buffer.length, 12), expectedExt);
};

/**
 * Verifies the uploaded file header magic bytes match the claimed image extension
 * (JPEG, PNG, or WebP) so spoofed MIME types or non-image files are rejected.
 */
const verifyImageMagicBytes = (filePath, expectedExt) => {
  try {
    const fd = fs.openSync(filePath, 'r');
    try {
      const header = Buffer.alloc(12);
      const bytesRead = fs.readSync(fd, header, 0, 12, 0);
      return matchesImageMagicBytes(header, bytesRead, expectedExt);
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return false;
  }
};

module.exports = {
  AVATAR_UPLOAD_ROOT,
  AVATAR_PUBLIC_PREFIX,
  ALLOWED_AVATAR_EXTENSIONS,
  ensureAvatarUploadDir,
  resolveSafeAvatarPath,
  extractAvatarFilenameFromUrl,
  deleteStoredAvatarFile,
  getAvatarMimeType,
  verifyImageMagicBytes,
  verifyImageMagicBytesFromBuffer,
};
