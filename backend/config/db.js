const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

let isConnecting = false;
let reconnectTimer = null;
let lastConnectionError = null;

const getDbStatus = () => {
  const state = mongoose.connection.readyState;
  const stateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  return {
    readyState: state,
    state: stateMap[state] || 'unknown',
    lastError: lastConnectionError,
  };
};

const scheduleReconnect = () => {
  if (reconnectTimer) {
    return;
  }

  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connectDB();
  }, 10000);
};

const attachConnectionListeners = () => {
  mongoose.connection.on('connected', () => {
    lastConnectionError = null;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected. Running in degraded mode until reconnection succeeds.');
    scheduleReconnect();
  });

  mongoose.connection.on('error', (error) => {
    lastConnectionError = error.message;
    console.error(`MongoDB connection error: ${error.message}`);
  });
};

let listenersAttached = false;

const runPostConnectMaintenance = async () => {
  try {
    const collection = mongoose.connection.collection('users');
    const indexes = await collection.indexes();
    const usernameIndex = indexes.find((idx) => idx.name === 'username_1');
    if (usernameIndex) {
      console.log('Dropping legacy username_1 index...');
      await collection.dropIndex('username_1');
      console.log('Index username_1 dropped successfully.');
    }
  } catch (error) {
    console.log('Auto-fix index note:', error.message);
  }
};

const connectDB = async () => {
  if (isConnecting || mongoose.connection.readyState === 1) {
    return;
  }

  if (!listenersAttached) {
    attachConnectionListeners();
    listenersAttached = true;
  }

  isConnecting = true;

  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    await runPostConnectMaintenance();
  } catch (error) {
    lastConnectionError = error.message;
    console.error(`MongoDB unavailable: ${error.message}`);
    console.warn('Server will continue running without database connectivity.');
    scheduleReconnect();
  } finally {
    isConnecting = false;
  }
};

module.exports = {
  connectDB,
  getDbStatus,
};
