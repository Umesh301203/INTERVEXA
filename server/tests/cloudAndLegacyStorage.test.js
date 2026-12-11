const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { EventEmitter } = require('events');

const cloudinaryService = require('../config/cloudinary');
const Resume = require('../models/Resume');
const User = require('../models/User');
const { verifyImageMagicBytesFromBuffer } = require('../utils/avatarStorage');
const { UPLOAD_ROOT } = require('../utils/resumeStorage');
const {
  ResumeExtractionError,
  extractAndAnalyzeResume,
} = require('../utils/resumeExtractor');
const {
  uploadResume,
  downloadResume,
  deleteResume,
} = require('../controllers/resumeController');
const {
  uploadProfilePicture,
  removeProfilePicture,
} = require('../controllers/studentController');

const createMockRes = () => {
  const res = new EventEmitter();
  res.statusCode = 200;
  res.headers = {};
  res.body = null;
  res.chunks = [];
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (payload) => {
    res.body = payload;
    return res;
  };
  res.setHeader = (k, v) => {
    res.headers[String(k).toLowerCase()] = v;
  };
  res.write = (chunk) => {
    res.chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    return true;
  };
  res.end = (chunk) => {
    if (chunk) res.write(chunk);
    res.emit('finish');
    return res;
  };
  return res;
};

describe('avatarStorage magic-byte buffer validation', () => {
  it('accepts valid JPEG, PNG, and WebP buffers and rejects spoofed headers', () => {
    const validJpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
    const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const validWebp = Buffer.from('RIFF1234WEBP', 'ascii');
    const spoofedPng = Buffer.from('%PDF-1.4 fake image header', 'ascii');

    assert.equal(verifyImageMagicBytesFromBuffer(validJpg, '.jpg'), true);
    assert.equal(verifyImageMagicBytesFromBuffer(validPng, '.png'), true);
    assert.equal(verifyImageMagicBytesFromBuffer(validWebp, '.webp'), true);
    assert.equal(verifyImageMagicBytesFromBuffer(spoofedPng, '.png'), false);
    assert.equal(verifyImageMagicBytesFromBuffer(Buffer.alloc(0), '.jpg'), false);
  });
});

describe('cloudinary config & env validation', () => {
  it('rejects missing or placeholder Cloudinary env values and accepts populated values', () => {
    const orig = {
      name: process.env.CLOUDINARY_CLOUD_NAME,
      key: process.env.CLOUDINARY_API_KEY,
      secret: process.env.CLOUDINARY_API_SECRET,
    };

    try {
      delete process.env.CLOUDINARY_CLOUD_NAME;
      delete process.env.CLOUDINARY_API_KEY;
      delete process.env.CLOUDINARY_API_SECRET;
      assert.equal(cloudinaryService.isCloudinaryConfigured(), false);

      process.env.CLOUDINARY_CLOUD_NAME = 'your_cloudinary_cloud_name';
      process.env.CLOUDINARY_API_KEY = '123456';
      process.env.CLOUDINARY_API_SECRET = 'secret';
      assert.equal(cloudinaryService.isCloudinaryConfigured(), false);

      process.env.CLOUDINARY_CLOUD_NAME = 'demo-cloud';
      process.env.CLOUDINARY_API_KEY = 'demo-key';
      process.env.CLOUDINARY_API_SECRET = 'demo-secret';
      assert.equal(cloudinaryService.isCloudinaryConfigured(), true);
    } finally {
      if (orig.name === undefined) delete process.env.CLOUDINARY_CLOUD_NAME;
      else process.env.CLOUDINARY_CLOUD_NAME = orig.name;
      if (orig.key === undefined) delete process.env.CLOUDINARY_API_KEY;
      else process.env.CLOUDINARY_API_KEY = orig.key;
      if (orig.secret === undefined) delete process.env.CLOUDINARY_API_SECRET;
      else process.env.CLOUDINARY_API_SECRET = orig.secret;
    }
  });
});

describe('resumeExtractor cloud & local routing', () => {
  it('throws 404 MISSING_FILE cleanly for missing legacy local resume without hitting cloud', async () => {
    await assert.rejects(
      () =>
        extractAndAnalyzeResume({
          storageDriver: 'local',
          storedName: 'nonexistent-legacy-qa-resume.pdf',
          extension: '.pdf',
        }),
      (err) => err instanceof ResumeExtractionError && err.code === 'MISSING_FILE' && err.statusCode === 404
    );
  });

  it('fetches private buffer from Cloudinary for storageDriver="cloud"', async () => {
    const origFetch = cloudinaryService.fetchPrivateBuffer;
    let fetchedId = '';

    try {
      cloudinaryService.fetchPrivateBuffer = async (publicId) => {
        fetchedId = publicId;
        return Buffer.from('not-a-real-pdf-buffer');
      };

      await assert.rejects(
        () =>
          extractAndAnalyzeResume({
            storageDriver: 'cloud',
            storedName: 'intervexa/resumes/u1/test.pdf',
            cloudPublicId: 'intervexa/resumes/u1/test.pdf',
            cloudResourceType: 'raw',
            cloudDeliveryType: 'authenticated',
            extension: '.pdf',
          }),
        (err) => err instanceof ResumeExtractionError && err.code === 'CORRUPTED_FILE'
      );

      assert.equal(fetchedId, 'intervexa/resumes/u1/test.pdf');
    } finally {
      cloudinaryService.fetchPrivateBuffer = origFetch;
    }
  });
});

describe('resumeController Cloudinary & legacy compatibility (mocked)', () => {
  it('enforces ownership, streams signed cloud download, and preserves inline/attachment disposition', async () => {
    const origFindById = Resume.findById;
    const origFetch = cloudinaryService.fetchPrivateBuffer;

    try {
      const validId = '507f1f77bcf86cd799439011';
      const cloudDoc = {
        _id: validId,
        student: '507f1f77bcf86cd799439099',
        originalName: 'Candidate Resume.pdf',
        storedName: 'intervexa/resumes/507f1f77bcf86cd799439099/sample.pdf',
        cloudPublicId: 'intervexa/resumes/507f1f77bcf86cd799439099/sample.pdf',
        cloudResourceType: 'raw',
        cloudDeliveryType: 'authenticated',
        storageDriver: 'cloud',
        mimeType: 'application/pdf',
      };

      Resume.findById = () => ({ lean: async () => cloudDoc });
      cloudinaryService.fetchPrivateBuffer = async () => Buffer.from('%PDF-test-stream');

      // Other student must receive 403
      const res403 = createMockRes();
      await downloadResume(
        { params: { id: validId }, query: {}, user: { _id: '507f1f77bcf86cd799439000' } },
        res403,
        (err) => { throw err; }
      );
      assert.equal(res403.statusCode, 403);

      // Owner previewing PDF gets inline disposition
      const resInline = createMockRes();
      const finishPromise = new Promise((resolve) => resInline.on('finish', resolve));
      await downloadResume(
        {
          params: { id: validId },
          query: { preview: 'true' },
          user: { _id: '507f1f77bcf86cd799439099' },
        },
        resInline,
        (err) => { throw err; }
      );
      await finishPromise;
      assert.equal(resInline.statusCode, 200);
      assert.equal(resInline.headers['content-disposition'], 'inline; filename="Candidate Resume.pdf"');
      assert.equal(resInline.headers['x-content-type-options'], 'nosniff');
      assert.equal(Buffer.concat(resInline.chunks).toString(), '%PDF-test-stream');
    } finally {
      Resume.findById = origFindById;
      cloudinaryService.fetchPrivateBuffer = origFetch;
    }
  });

  it('streams legacy storageDriver="local" resume cleanly from disk when present', async () => {
    const origFindById = Resume.findById;
    const tempFilename = `qa-unit-legacy-${Date.now()}.docx`;
    fs.mkdirSync(UPLOAD_ROOT, { recursive: true });
    const tempFilePath = path.join(UPLOAD_ROOT, tempFilename);
    fs.writeFileSync(tempFilePath, Buffer.from('legacy-local-docx-content'));

    try {
      const validId = '507f1f77bcf86cd799439012';
      Resume.findById = () => ({
        lean: async () => ({
          _id: validId,
          student: '507f1f77bcf86cd799439099',
          originalName: 'Legacy.docx',
          storedName: tempFilename,
          storageDriver: 'local',
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        }),
      });

      const res = createMockRes();
      const finishPromise = new Promise((resolve) => res.on('finish', resolve));
      await downloadResume(
        {
          params: { id: validId },
          query: { preview: 'true' },
          user: { _id: '507f1f77bcf86cd799439099' },
        },
        res,
        (err) => { throw err; }
      );
      await finishPromise;
      assert.equal(res.statusCode, 200);
      assert.equal(res.headers['content-disposition'], 'attachment; filename="Legacy.docx"');
      assert.equal(Buffer.concat(res.chunks).toString(), 'legacy-local-docx-content');
    } finally {
      Resume.findById = origFindById;
      if (fs.existsSync(tempFilePath)) fs.unlinkSync(tempFilePath);
    }
  });

  it('deletes cloud resume asset via Cloudinary on deleteResume', async () => {
    const origFindById = Resume.findById;
    const origFindOne = Resume.findOne;
    const origDeleteAsset = cloudinaryService.deleteAsset;
    const deletedCalls = [];

    try {
      const validId = '507f1f77bcf86cd799439013';
      Resume.findById = async () => ({
        _id: validId,
        student: '507f1f77bcf86cd799439099',
        isActive: false,
        storageDriver: 'cloud',
        storedName: 'intervexa/resumes/507f1f77bcf86cd799439099/del.pdf',
        cloudPublicId: 'intervexa/resumes/507f1f77bcf86cd799439099/del.pdf',
        cloudResourceType: 'raw',
        cloudDeliveryType: 'authenticated',
        deleteOne: async () => ({ deletedCount: 1 }),
      });
      Resume.findOne = async () => null;
      cloudinaryService.deleteAsset = async (publicId, opts) => {
        deletedCalls.push({ publicId, opts });
        return { result: 'ok' };
      };

      const res = createMockRes();
      await deleteResume(
        { params: { id: validId }, user: { _id: '507f1f77bcf86cd799439099' } },
        res,
        (err) => { throw err; }
      );
      assert.equal(res.statusCode, 200);
      assert.equal(deletedCalls.length, 1);
      assert.equal(deletedCalls[0].publicId, 'intervexa/resumes/507f1f77bcf86cd799439099/del.pdf');
      assert.equal(deletedCalls[0].opts.deliveryType, 'authenticated');
    } finally {
      Resume.findById = origFindById;
      Resume.findOne = origFindOne;
      cloudinaryService.deleteAsset = origDeleteAsset;
    }
  });

  it('returns 400 when uploadResume receives no file without calling Cloudinary', async () => {
    const origUpload = cloudinaryService.uploadBuffer;
    let called = false;
    try {
      cloudinaryService.uploadBuffer = async () => {
        called = true;
        return {};
      };
      const res = createMockRes();
      await uploadResume({ user: { _id: 'u1' } }, res, (err) => { throw err; });
      assert.equal(res.statusCode, 400);
      assert.equal(called, false);
    } finally {
      cloudinaryService.uploadBuffer = origUpload;
    }
  });

  it('passes folder="INTERVEXA/resumes" with raw/authenticated options and rolls back on DB failure', async () => {
    const origUpload = cloudinaryService.uploadBuffer;
    const origDelete = cloudinaryService.deleteAsset;
    const origCount = Resume.countDocuments;
    const origCreate = Resume.create;

    const buildMinimalPdf = (text) => {
      const streamBody = `BT /F1 12 Tf 72 720 Td (${text}) Tj ET`;
      const objects = [
        '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
        `4 0 obj\n<< /Length ${Buffer.byteLength(streamBody, 'utf8')} >>\nstream\n${streamBody}\nendstream\nendobj\n`,
        '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
      ];
      let pdf = '%PDF-1.4\n';
      const offsets = [0];
      for (const obj of objects) {
        offsets.push(Buffer.byteLength(pdf, 'utf8'));
        pdf += obj;
      }
      const xrefStart = Buffer.byteLength(pdf, 'utf8');
      pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
      for (let i = 1; i <= objects.length; i++) {
        pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
      }
      pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
      return Buffer.from(pdf, 'utf8');
    };

    const capturedOpts = [];
    const rolledBack = [];

    try {
      cloudinaryService.uploadBuffer = async (_buf, opts) => {
        capturedOpts.push(opts);
        return {
          public_id: `${opts.folder}/${opts.public_id}`,
          resource_type: 'raw',
          type: 'authenticated',
        };
      };
      cloudinaryService.deleteAsset = async (publicId, opts) => {
        rolledBack.push({ publicId, opts });
        return { result: 'ok' };
      };
      Resume.countDocuments = async () => 0;
      Resume.create = async () => {
        throw new Error('Simulated Resume.create failure');
      };

      const pdfBuf = buildMinimalPdf(
        'Software Engineer skilled in JavaScript React Node Express MongoDB SQL'
      );
      let nextErr = null;
      await uploadResume(
        {
          user: { _id: '507f1f77bcf86cd799439099' },
          body: {},
          file: {
            originalname: 'Resume.pdf',
            mimetype: 'application/pdf',
            size: pdfBuf.length,
            buffer: pdfBuf,
          },
        },
        createMockRes(),
        (err) => {
          nextErr = err;
        }
      );

      assert.ok(nextErr instanceof Error);
      assert.equal(capturedOpts.length, 1);
      assert.equal(capturedOpts[0].folder, 'INTERVEXA/resumes');
      assert.equal(capturedOpts[0].resource_type, 'raw');
      assert.equal(capturedOpts[0].type, 'authenticated');
      assert.ok(capturedOpts[0].public_id.endsWith('.pdf'));
      assert.equal(rolledBack.length, 1);
      assert.ok(rolledBack[0].publicId.startsWith('INTERVEXA/resumes/'));
      assert.equal(rolledBack[0].opts.deliveryType, 'authenticated');
    } finally {
      cloudinaryService.uploadBuffer = origUpload;
      cloudinaryService.deleteAsset = origDelete;
      Resume.countDocuments = origCount;
      Resume.create = origCreate;
    }
  });
});

describe('studentController avatar Cloudinary rollback & reference checks (mocked)', () => {
  it('passes folder="INTERVEXA/profile-pictures" and rolls back uploaded Cloudinary avatar if user.save() fails', async () => {
    const origUpload = cloudinaryService.uploadBuffer;
    const origDelete = cloudinaryService.deleteAsset;
    const capturedOpts = [];
    const deletedPublicIds = [];

    try {
      cloudinaryService.uploadBuffer = async (_buf, opts) => {
        capturedOpts.push(opts);
        const fullId = `${opts.folder}/${opts.public_id}`;
        return {
          public_id: fullId,
          secure_url: `https://res.cloudinary.com/demo/image/upload/${fullId}.png`,
        };
      };
      cloudinaryService.deleteAsset = async (id) => {
        deletedPublicIds.push(id);
        return { result: 'ok' };
      };

      const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x01]);
      const fakeUser = {
        _id: '507f1f77bcf86cd799439099',
        profilePicture: '',
        profilePicturePublicId: '',
        save: async () => {
          throw new Error('Simulated DB failure');
        },
      };

      let passedErr = null;
      await uploadProfilePicture(
        {
          user: fakeUser,
          file: { originalname: 'avatar.png', buffer: validPng, size: validPng.length },
        },
        createMockRes(),
        (err) => {
          passedErr = err;
        }
      );

      assert.ok(passedErr instanceof Error);
      assert.equal(capturedOpts.length, 1);
      assert.equal(capturedOpts[0].folder, 'INTERVEXA/profile-pictures');
      assert.equal(capturedOpts[0].resource_type, 'image');
      assert.equal(capturedOpts[0].type, 'upload');
      assert.equal(deletedPublicIds.length, 1);
      assert.ok(deletedPublicIds[0].startsWith('INTERVEXA/profile-pictures/507f1f77bcf86cd799439099_'));
    } finally {
      cloudinaryService.uploadBuffer = origUpload;
      cloudinaryService.deleteAsset = origDelete;
    }
  });

  it('skips deleting Cloudinary avatar when another user still references it, and deletes when unreferenced', async () => {
    const origExists = User.exists;
    const origDelete = cloudinaryService.deleteAsset;
    const deletedIds = [];

    try {
      cloudinaryService.deleteAsset = async (id) => {
        deletedIds.push(id);
        return { result: 'ok' };
      };

      // Case 1: still referenced by another user
      User.exists = async () => ({ _id: 'other-user' });
      const user1 = {
        _id: 'user-1',
        name: 'Student One',
        email: 'one@example.com',
        role: 'student',
        profilePicture: 'https://res.cloudinary.com/demo/image/upload/intervexa/avatars/shared.png',
        profilePicturePublicId: 'intervexa/avatars/shared',
        save: async () => {},
      };
      const res1 = createMockRes();
      await removeProfilePicture({ user: user1 }, res1, (err) => { throw err; });
      assert.equal(res1.statusCode, 200);
      assert.equal(deletedIds.length, 0);

      // Case 2: unreferenced
      User.exists = async () => null;
      const user2 = {
        _id: 'user-2',
        name: 'Student Two',
        email: 'two@example.com',
        role: 'student',
        profilePicture: 'https://res.cloudinary.com/demo/image/upload/intervexa/avatars/unique.png',
        profilePicturePublicId: 'intervexa/avatars/unique',
        save: async () => {},
      };
      const res2 = createMockRes();
      await removeProfilePicture({ user: user2 }, res2, (err) => { throw err; });
      assert.equal(res2.statusCode, 200);
      assert.deepEqual(deletedIds, ['intervexa/avatars/unique']);
    } finally {
      User.exists = origExists;
      cloudinaryService.deleteAsset = origDelete;
    }
  });
});

describe('uploadMiddleware & route module initialization', () => {
  const { Readable } = require('stream');
  const uploadMiddleware = require('../middleware/uploadMiddleware');
  const resumeRoutes = require('../routes/resumeRoutes');
  const studentRoutes = require('../routes/studentRoutes');

  const runMultipart = (middleware, fieldName, filename, mimeType, payloadBuf) =>
    new Promise((resolve) => {
      const boundary = '----IntervexaQaBoundary12345';
      const head = Buffer.from(
        `--${boundary}\r\n` +
          `Content-Disposition: form-data; name="${fieldName}"; filename="${filename}"\r\n` +
          `Content-Type: ${mimeType}\r\n\r\n`,
        'utf8'
      );
      const tail = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf8');
      const fullBody = Buffer.concat([head, payloadBuf, tail]);

      const req = Readable.from(fullBody);
      req.headers = {
        'content-type': `multipart/form-data; boundary=${boundary}`,
        'content-length': String(fullBody.length),
      };

      const res = createMockRes();
      middleware(req, res, () => {
        resolve({ req, res, nextCalled: true });
      });

      const origJson = res.json;
      res.json = (payload) => {
        origJson(payload);
        resolve({ req, res, nextCalled: false });
        return res;
      };
    });

  it('loads uploadMiddleware and route modules without ReferenceError and exports 5 MB limits', () => {
    assert.equal(typeof uploadMiddleware.uploadResumeMiddleware, 'function');
    assert.equal(typeof uploadMiddleware.uploadAvatarMiddleware, 'function');
    assert.equal(uploadMiddleware.MAX_RESUME_SIZE_BYTES, 5 * 1024 * 1024);
    assert.equal(uploadMiddleware.MAX_AVATAR_SIZE_BYTES, 5 * 1024 * 1024);
    assert.ok(resumeRoutes);
    assert.ok(studentRoutes);
  });

  it('enforces avatar extension/MIME filters and buffers valid uploads in memory', async () => {
    const badExt = await runMultipart(
      uploadMiddleware.uploadAvatarMiddleware,
      'avatar',
      'anim.gif',
      'image/gif',
      Buffer.from('GIF89a')
    );
    assert.equal(badExt.nextCalled, false);
    assert.equal(badExt.res.statusCode, 400);
    assert.equal(badExt.res.body.message, 'Only JPG, PNG, and WebP images are allowed.');

    const badMime = await runMultipart(
      uploadMiddleware.uploadAvatarMiddleware,
      'avatar',
      'photo.png',
      'application/pdf',
      Buffer.from('%PDF-1.4')
    );
    assert.equal(badMime.nextCalled, false);
    assert.equal(badMime.res.statusCode, 400);

    const pngBytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const valid = await runMultipart(
      uploadMiddleware.uploadAvatarMiddleware,
      'avatar',
      'photo.png',
      'image/png',
      pngBytes
    );
    assert.equal(valid.nextCalled, true);
    assert.equal(Buffer.isBuffer(valid.req.file?.buffer), true);
    assert.equal(valid.req.file?.path, undefined);
  });

  it('enforces resume extension/MIME filters and buffers valid uploads in memory', async () => {
    const badExt = await runMultipart(
      uploadMiddleware.uploadResumeMiddleware,
      'resume',
      'notes.txt',
      'text/plain',
      Buffer.from('plain text')
    );
    assert.equal(badExt.nextCalled, false);
    assert.equal(badExt.res.statusCode, 400);
    assert.equal(badExt.res.body.message, 'Only PDF, DOC, and DOCX files are allowed.');

    const valid = await runMultipart(
      uploadMiddleware.uploadResumeMiddleware,
      'resume',
      'resume.pdf',
      'application/pdf',
      Buffer.from('%PDF-1.4 sample')
    );
    assert.equal(valid.nextCalled, true);
    assert.equal(Buffer.isBuffer(valid.req.file?.buffer), true);
    assert.equal(valid.req.file?.path, undefined);
  });
});
