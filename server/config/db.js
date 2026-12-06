const dns = require('dns');
const mongoose = require('mongoose');

const PUBLIC_DNS_SERVERS = ['8.8.8.8', '1.1.1.1'];

const MONGOOSE_CONNECT_OPTIONS = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4,
};

let activeConnectPromise = null;
let listenersAttached = false;
let lastFailureAt = 0;
const RECONNECT_COOLDOWN_MS = 5000;

const isSrvDnsError = (error) => {
  if (!error) return false;
  const msg = String(error.message || '');
  return (
    /querySrv|queryTxt/i.test(msg) ||
    ['ECONNREFUSED', 'ETIMEOUT', 'ESERVFAIL'].includes(error.code)
  );
};

const attachConnectionListeners = () => {
  if (listenersAttached) return;
  listenersAttached = true;

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB reconnected.');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`MongoDB runtime error: ${err.message}`);
  });
};

/**
 * Connect to MongoDB using Mongoose with fast server selection, IPv4 preference,
 * and automatic public DNS fallback if local DNS refuses SRV/TXT lookups.
 * Deduplicates concurrent connection attempts and never logs credentials.
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (activeConnectPromise) {
    return activeConnectPromise;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn(
      'MONGO_URI is not defined in environment variables. Skipping database connection.'
    );
    return false;
  }

  attachConnectionListeners();

  activeConnectPromise = (async () => {
    try {
      const conn = await mongoose.connect(mongoUri, MONGOOSE_CONNECT_OPTIONS);
      lastFailureAt = 0;
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return true;
    } catch (error) {
      if (mongoUri.startsWith('mongodb+srv://') && isSrvDnsError(error)) {
        try {
          dns.setServers(PUBLIC_DNS_SERVERS);
          const conn = await mongoose.connect(mongoUri, MONGOOSE_CONNECT_OPTIONS);
          lastFailureAt = 0;
          console.log(
            `MongoDB connected (via fallback DNS): ${conn.connection.host}`
          );
          return true;
        } catch (retryError) {
          lastFailureAt = Date.now();
          console.error(`MongoDB connection error: ${retryError.message}`);
          return false;
        }
      }

      lastFailureAt = Date.now();
      console.error(`MongoDB connection error: ${error.message}`);
      return false;
    } finally {
      activeConnectPromise = null;
    }
  })();

  return activeConnectPromise;
};

/**
 * Ensures an active MongoDB connection before executing DB-dependent requests.
 * Respects a short cooldown after failed attempts so routes fail fast with 503
 * instead of hanging until the frontend 20s timeout expires.
 */
const ensureConnected = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }
  if (!activeConnectPromise && Date.now() - lastFailureAt < RECONNECT_COOLDOWN_MS) {
    return false;
  }
  return connectDB();
};

module.exports = connectDB;
module.exports.ensureConnected = ensureConnected;
