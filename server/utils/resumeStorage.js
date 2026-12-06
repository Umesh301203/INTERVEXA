const fs = require('fs');
const path = require('path');

const UPLOAD_ROOT = path.resolve(__dirname, '..', 'uploads', 'resumes');

const ensureUploadDir = () => {
  if (!fs.existsSync(UPLOAD_ROOT)) {
    fs.mkdirSync(UPLOAD_ROOT, { recursive: true });
  }
  return UPLOAD_ROOT;
};

/**
 * Safely resolves a stored filename within UPLOAD_ROOT, preventing any path traversal.
 */
const resolveSafeResumePath = (storedName) => {
  const safeBase = path.basename(String(storedName || ''));
  if (!safeBase || safeBase !== String(storedName || '')) {
    return null;
  }

  const resolved = path.resolve(UPLOAD_ROOT, safeBase);
  if (!resolved.startsWith(`${UPLOAD_ROOT}${path.sep}`)) {
    return null;
  }

  return resolved;
};

const resumeFileExists = (storedName) => {
  const safePath = resolveSafeResumePath(storedName);
  return Boolean(safePath && fs.existsSync(safePath));
};

const deleteStoredResumeFile = (storedName) => {
  const safePath = resolveSafeResumePath(storedName);
  if (safePath && fs.existsSync(safePath)) {
    fs.unlinkSync(safePath);
    return true;
  }
  return false;
};

module.exports = {
  UPLOAD_ROOT,
  ensureUploadDir,
  resolveSafeResumePath,
  resumeFileExists,
  deleteStoredResumeFile,
};
