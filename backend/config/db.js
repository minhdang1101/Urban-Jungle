const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);

    // Fix: Drop duplicate username index if it exists (legacy index causing issues with social login)
    try {
      const collection = mongoose.connection.collection('users');
      const indexes = await collection.indexes();
      const usernameIndex = indexes.find(idx => idx.name === 'username_1');
      if (usernameIndex) {
        console.log('Dropping legacy username_1 index...');
        await collection.dropIndex('username_1');
        console.log('Index username_1 dropped successfully.');
      }
    } catch (err) {
      console.log("Auto-fix index note: ", err.message);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;