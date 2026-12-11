const { Readable } = require('stream');
const { v2: cloudinary } = require('cloudinary');

const CLOUDINARY_FOLDERS = Object.freeze({
  RESUMES: 'INTERVEXA/resumes',
  PROFILE_PICTURES: 'INTERVEXA/profile-pictures',
});

const PLACEHOLDER_VALUES = new Set([
  'your_cloudinary_cloud_name',
  'your_cloudinary_api_key',
  'your_cloudinary_api_secret',
]);

let configuredSignature = '';

/**
 * Checks whether all required Cloudinary server environment variables are configured.
 */
const isCloudinaryConfigured = () => {
  const cloudName = String(process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  const apiKey = String(process.env.CLOUDINARY_API_KEY || '').trim();
  const apiSecret = String(process.env.CLOUDINARY_API_SECRET || '').trim();

  if (!cloudName || !apiKey || !apiSecret) {
    return false;
  }

  if (
    PLACEHOLDER_VALUES.has(cloudName) ||
    PLACEHOLDER_VALUES.has(apiKey) ||
    PLACEHOLDER_VALUES.has(apiSecret)
  ) {
    return false;
  }

  return true;
};

/**
 * Applies Cloudinary SDK configuration lazily from server-only environment variables.
 * Never logs or exposes API credentials.
 */
const getConfiguredClient = () => {
  if (!isCloudinaryConfigured()) {
    const err = new Error(
      'Cloud media storage is not configured on the server.'
    );
    err.statusCode = 503;
    err.code = 'STORAGE_NOT_CONFIGURED';
    throw err;
  }

  const cloudName = String(process.env.CLOUDINARY_CLOUD_NAME).trim();
  const apiKey = String(process.env.CLOUDINARY_API_KEY).trim();
  const apiSecret = String(process.env.CLOUDINARY_API_SECRET).trim();
  const nextSignature = `${cloudName}:${apiKey}:${apiSecret.length}`;

  if (configuredSignature !== nextSignature) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    configuredSignature = nextSignature;
  }

  return cloudinary;
};

/**
 * Uploads an in-memory file Buffer to Cloudinary via upload_stream.
 */
const uploadBuffer = (buffer, options = {}) => {
  const client = getConfiguredClient();

  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    const err = new Error('Uploaded file buffer is empty.');
    err.statusCode = 400;
    return Promise.reject(err);
  }

  return new Promise((resolve, reject) => {
    const stream = client.uploader.upload_stream(options, (error, result) => {
      if (error) {
        const wrapped = new Error('Failed to store uploaded file in cloud storage.');
        wrapped.statusCode = error.http_code >= 400 && error.http_code < 500 ? 400 : 502;
        wrapped.code = 'CLOUD_UPLOAD_FAILED';
        return reject(wrapped);
      }
      if (!result || !result.public_id) {
        const wrapped = new Error('Cloud storage returned an incomplete upload response.');
        wrapped.statusCode = 502;
        wrapped.code = 'CLOUD_UPLOAD_FAILED';
        return reject(wrapped);
      }
      return resolve(result);
    });

    Readable.from(buffer).pipe(stream);
  });
};

/**
 * Generates a short-lived signed download URL for private/authenticated Cloudinary assets.
 */
const getSignedDownloadUrl = (
  publicId,
  {
    resourceType = 'raw',
    deliveryType = 'authenticated',
    format = undefined,
    ttlSeconds = 120,
  } = {}
) => {
  const client = getConfiguredClient();
  const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;

  return client.utils.private_download_url(publicId, format || undefined, {
    resource_type: resourceType,
    type: deliveryType,
    expires_at: expiresAt,
  });
};

/**
 * Fetches private/authenticated Cloudinary asset bytes into a Node Buffer server-side.
 */
const fetchPrivateBuffer = async (publicId, options = {}) => {
  const signedUrl = getSignedDownloadUrl(publicId, options);
  const response = await fetch(signedUrl);

  if (!response.ok) {
    const err = new Error('Unable to retrieve file from cloud storage.');
    err.statusCode = response.status === 404 ? 404 : 502;
    err.code = response.status === 404 ? 'MISSING_FILE' : 'CLOUD_FETCH_FAILED';
    throw err;
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
};

/**
 * Deletes an asset from Cloudinary, ignoring already-missing assets cleanly.
 */
const deleteAsset = async (
  publicId,
  { resourceType = 'raw', deliveryType = 'authenticated' } = {}
) => {
  if (!publicId || !isCloudinaryConfigured()) {
    return { result: 'skipped' };
  }

  const client = getConfiguredClient();
  return client.uploader.destroy(publicId, {
    resource_type: resourceType,
    type: deliveryType,
    invalidate: true,
  });
};

module.exports = {
  CLOUDINARY_FOLDERS,
  isCloudinaryConfigured,
  getConfiguredClient,
  uploadBuffer,
  getSignedDownloadUrl,
  fetchPrivateBuffer,
  deleteAsset,
};
