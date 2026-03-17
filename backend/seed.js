/**
 * Seed Script for SafeRoute
 * Populates MongoDB with demo data for testing
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Report = require('./models/Report');
const { mockReports } = require('./utils/mockData');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/saferoute';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Report.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create demo users
    const users = await User.create([
      { username: 'demo_user', email: 'demo@saferoute.com', password: 'demo123', userType: 'general' },
      { username: 'admin', email: 'admin@saferoute.com', password: 'admin123', userType: 'general', isAdmin: true },
      { username: 'priya', email: 'priya@saferoute.com', password: 'priya123', userType: 'women' },
      { username: 'ramesh', email: 'ramesh@saferoute.com', password: 'ramesh123', userType: 'elderly' }
    ]);
    console.log(`👤 Created ${users.length} demo users`);

    // Create reports from mock data
    const reportDocs = mockReports.map((report, idx) => ({
      ...report,
      userId: users[idx % users.length]._id,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Random time in last 7 days
    }));

    await Report.insertMany(reportDocs);
    console.log(`📍 Created ${reportDocs.length} demo reports`);

    console.log('\n🎉 Seed complete! Demo credentials:');
    console.log('   User:  demo@saferoute.com / demo123');
    console.log('   Admin: admin@saferoute.com / admin123');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();
