const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // This connects to a database named 'achi_music' on your computer
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/achi_music');
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1); // Stop the server if the database fails
  }
};

module.exports = connectDB;