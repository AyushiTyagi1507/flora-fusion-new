// ===== Flora Fusion - db.js =====
// MongoDB connection setup

const mongoose = require('mongoose');

const db = {
  // Connect to MongoDB
  connect: async () => {
    try {
      const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/flora_fusion';
      
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });

      console.log('✅ Connected to MongoDB successfully!');
      console.log(`Database: ${mongoose.connection.name}`);
      
      return mongoose.connection;
    } catch (err) {
      console.error('❌ MongoDB Connection Error:', err.message);
      throw err;
    }
  },

  // Disconnect from MongoDB
  disconnect: async () => {
    try {
      await mongoose.disconnect();
      console.log('✅ Disconnected from MongoDB');
    } catch (err) {
      console.error('❌ Disconnection Error:', err.message);
      throw err;
    }
  },

  // Get connection status
  isConnected: () => {
    return mongoose.connection.readyState === 1;
  },

  // Clear all data (use carefully!)
  clearDatabase: async () => {
    try {
      const collections = mongoose.connection.collections;
      
      for (const key in collections) {
        const collection = collections[key];
        await collection.deleteMany({});
      }
      
      console.log('✅ Database cleared');
    } catch (err) {
      console.error('❌ Clear Database Error:', err.message);
      throw err;
    }
  }
};

module.exports = db;