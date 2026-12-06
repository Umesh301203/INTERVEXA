const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const { ensureConnected } = require('./config/db');
const seedDefaultAdmin = require('./config/seedAdmin');
const seedCurriculum = require('./seeds/seedContent');
const {
  resolveSafeAvatarPath,
  getAvatarMimeType,
} = require('./utils/avatarStorage');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const catalogRoutes = require('./routes/catalogRoutes');
const interviewRoutes = require('./routes/interviewRoutes');
const studentRoutes = require('./routes/studentRoutes');
const resumeRoutes = require('./routes/resumeRoutes');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const LOCAL_DEV_ORIGINS = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

const CLOUDFLARE_QUICK_TUNNEL_HOST_REGEX =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.trycloudflare\.com$/;

const isCloudflareQuickTunnelOrigin = (origin) => {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password || parsed.port) return false;
    if (parsed.pathname !== '/' || parsed.search || parsed.hash) return false;
    return CLOUDFLARE_QUICK_TUNNEL_HOST_REGEX.test(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
};

const isAllowedCorsOrigin = (normalizedOrigin) =>
  allowedOrigins.includes(normalizedOrigin) ||
  LOCAL_DEV_ORIGINS.has(normalizedOrigin) ||
  isCloudflareQuickTunnelOrigin(normalizedOrigin);

// Bound Mongoose command buffering so queries never stall indefinitely
mongoose.set('bufferTimeoutMS', 5000);

// Middleware
const corsOptions = {
  origin: (origin, callback) => {
    // Allow same-origin/server-to-server requests (e.g. curl, Render health checks)
    if (!origin) return callback(null, true);
    const normalizedOrigin = origin.trim().replace(/\/+$/, '');
    if (isAllowedCorsOrigin(normalizedOrigin)) {
      return callback(null, true);
    }
    const err = new Error('Origin not allowed by CORS policy.');
    err.statusCode = 403;
    return callback(err);
  },
  credentials: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'INTERVEXA API',
    health: '/api/health',
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(200).json({
    status: 'ok',
    message: 'INTERVEXA API is running',
    database: dbStates[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString(),
  });
});

// Serve validated user profile pictures safely without directory listing or path traversal
app.get('/api/uploads/avatars/:filename', (req, res) => {
  const safePath = resolveSafeAvatarPath(req.params.filename);
  if (!safePath || !fs.existsSync(safePath)) {
    return res.status(404).json({
      success: false,
      message: 'Profile picture not found.',
    });
  }

  res.setHeader('Content-Type', getAvatarMimeType(safePath));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  return res.sendFile(safePath);
});

let startupSeedDone = false;
let startupSeedPromise = null;

const runStartupSeedsOnce = async () => {
  if (startupSeedDone) return;
  if (process.env.SKIP_STARTUP_SEED === 'true') {
    startupSeedDone = true;
    console.log('Startup seeding skipped (SKIP_STARTUP_SEED=true).');
    return;
  }
  if (!startupSeedPromise) {
    startupSeedPromise = (async () => {
      try {
        await seedDefaultAdmin();
        await seedCurriculum();
        startupSeedDone = true;
      } catch (seedErr) {
        console.error(`Startup seed error: ${seedErr.message}`);
      } finally {
        startupSeedPromise = null;
      }
    })();
  }
  await startupSeedPromise;
};

// Ensure MongoDB is connected before any DB-dependent API route runs
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') {
    return next();
  }

  if (mongoose.connection.readyState === 1) {
    return next();
  }

  const reconnected = await ensureConnected();
  if (reconnected && mongoose.connection.readyState === 1) {
    await runStartupSeedsOnce();
    return next();
  }

  return res.status(503).json({
    success: false,
    code: 'DB_UNAVAILABLE',
    message:
      'Database connection is currently unavailable. Please verify MongoDB connectivity and try again.',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/resumes', resumeRoutes);

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Requested API endpoint was not found.',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  console.error(`Server error: ${err.message}`);
  const statusCode = err.statusCode || err.status || 500;
  return res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? 'An unexpected server error occurred.'
        : err.message,
  });
});

// Start server after initializing DB connection, admin seed, and idempotent curriculum seed
const startServer = async () => {
  const isConnected = await connectDB();
  if (isConnected) {
    await runStartupSeedsOnce();
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
