const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const { protect, authorizeRoles, requireAdmin } = require('../middleware/authMiddleware');
const { getCatalogOptions } = require('../controllers/questionController');

const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
};

describe('authMiddleware (isolated without DB connection)', () => {
  it('authorizeRoles and requireAdmin enforce role checks cleanly', () => {
    const res401 = createMockRes();
    let called = false;
    requireAdmin({}, res401, () => {
      called = true;
    });
    assert.equal(res401.statusCode, 401);
    assert.equal(called, false);

    const res403 = createMockRes();
    requireAdmin({ user: { role: 'student' } }, res403, () => {
      called = true;
    });
    assert.equal(res403.statusCode, 403);
    assert.equal(called, false);

    const res200 = createMockRes();
    authorizeRoles('student', 'admin')({ user: { role: 'admin' } }, res200, () => {
      called = true;
    });
    assert.equal(called, true);
  });

  it('protect rejects missing or invalid Bearer tokens and accepts valid mocked user lookup', async () => {
    const origSecret = process.env.JWT_SECRET;
    const origFindById = User.findById;
    process.env.JWT_SECRET = 'isolated_unit_test_secret_key';

    try {
      // Missing Authorization header
      const resNoAuth = createMockRes();
      let nextCalled = false;
      await protect({ headers: {} }, resNoAuth, () => {
        nextCalled = true;
      });
      assert.equal(resNoAuth.statusCode, 401);
      assert.equal(nextCalled, false);

      // Invalid token signature
      const resBadToken = createMockRes();
      await protect(
        { headers: { authorization: 'Bearer invalid.jwt.token' } },
        resBadToken,
        () => {
          nextCalled = true;
        }
      );
      assert.equal(resBadToken.statusCode, 401);
      assert.equal(nextCalled, false);

      // Valid signed token with mocked User.findById
      const validToken = jwt.sign({ id: 'mock-user-id', role: 'student' }, process.env.JWT_SECRET, {
        expiresIn: '1h',
      });
      const fakeUser = { _id: 'mock-user-id', role: 'student', name: 'Test Student' };
      User.findById = async () => fakeUser;

      const reqOk = { headers: { authorization: `Bearer ${validToken}` } };
      const resOk = createMockRes();
      await protect(reqOk, resOk, () => {
        nextCalled = true;
      });
      assert.equal(nextCalled, true);
      assert.deepEqual(reqOk.user, fakeUser);
    } finally {
      User.findById = origFindById;
      if (origSecret === undefined) delete process.env.JWT_SECRET;
      else process.env.JWT_SECRET = origSecret;
    }
  });
});

describe('catalog options API', () => {
  it('getCatalogOptions advertises only supported interview modes (mcq and text)', async () => {
    const res = createMockRes();
    await getCatalogOptions({}, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);

    const modes = res.body.options.interviewModes.map((m) => m.value);
    assert.deepEqual(modes, ['mcq', 'text']);
    assert.ok(!modes.includes('mixed'));
  });
});
