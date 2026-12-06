const mongoose = require('mongoose');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const escapeRegex = (value) =>
  String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const parsePagination = (query, defaultLimit = 20, maxLimit = 100) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const requestedLimit = Number.parseInt(query.limit, 10) || defaultLimit;
  const limit = Math.min(maxLimit, Math.max(1, requestedLimit));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const asTrimmedString = (value) =>
  typeof value === 'string' ? value.trim() : '';

const parseActiveFilter = (value) => {
  if (value === 'true' || value === true) return true;
  if (value === 'false' || value === false) return false;
  return undefined;
};

const parseBooleanInput = (value, fallback = true) => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }
  if (value === 1 || value === '1') return true;
  if (value === 0 || value === '0') return false;
  return value !== undefined ? Boolean(value) : fallback;
};

const handleWriteError = (error, res, duplicateMessage) => {
  if (error?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: duplicateMessage || 'A matching record already exists.',
    });
  }
  if (error?.name === 'ValidationError') {
    const firstError = Object.values(error.errors || {})[0]?.message;
    return res.status(400).json({
      success: false,
      message: firstError || 'Invalid field values provided.',
    });
  }
  return null;
};

module.exports = {
  isValidObjectId,
  escapeRegex,
  parsePagination,
  asTrimmedString,
  parseActiveFilter,
  parseBooleanInput,
  handleWriteError,
};
