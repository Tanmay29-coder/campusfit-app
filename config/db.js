const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  // ❌ Fail fast if missing env
  if (!mongoURI) {
    console.error('❌ MONGO_URI is missing in environment variables');
    console.error('👉 Add it in .env or docker-compose.yaml');
    process.exit(1);
  }

  try {
    console.log('🔄 Connecting to MongoDB...');

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // fail fast if DB not reachable
      maxPoolSize: 10,
    });

    console.log('✅ MongoDB connected successfully');
    console.log(`📦 Database: ${mongoose.connection.name}`);

  } catch (error) {
    console.error('❌ MongoDB connection failed');
    console.error('Reason:', error.message);

    console.log('\n🛠️ Troubleshooting:');
    console.log('1. Check if MongoDB container is running');
    console.log('2. Ensure MONGO_URI = mongodb://mongo:27017/campusfit');
    console.log('3. Verify docker-compose service name is "mongo"');
    console.log('4. Run: docker compose down -v && docker compose up --build');

    process.exit(1);
  }
};

// Handle runtime connection errors
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('🔁 MongoDB reconnected');
});

module.exports = connectDB;