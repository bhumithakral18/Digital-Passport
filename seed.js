require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Startup = require('./models/Startup');
const Request = require('./models/Request');

const seedData = async () => {
  await connectDB();

  await User.deleteMany();
  await Startup.deleteMany();
  await Request.deleteMany();

  const users = await User.insertMany([
    { name: 'Aarav Sharma', email: 'user@demo.com', password: 'hashed_password_123', role: 'user', location: 'Greater Noida' },
    { name: 'TechFix Founder', email: 'startup@demo.com', password: 'hashed_password_123', role: 'startup', location: 'Noida' },
    { name: 'Ministry Innovation Officer', email: 'govt@demo.com', password: 'hashed_password_123', role: 'government', location: 'New Delhi' },
    { name: 'Platform Admin', email: 'admin@demo.com', password: 'hashed_password_123', role: 'admin', location: 'Greater Noida' }
  ]);

  const startup = await Startup.create({
    userId: users[1]._id,
    companyName: 'ByteCare Diagnostics',
    domain: 'Digital',
    description: 'Rapid motherboard repair, laptop diagnostics, and network setup.',
    services: ['Laptop Repair', 'Data Recovery', 'Wi-Fi Mesh Setup'],
    pricingRange: '₹499 - ₹2500',
    location: 'Greater Noida',
    certifications: ['ISO 9001', 'Startup India Recognized'],
    isVerified: true,
    averageRating: 4.8,
    totalReviews: 24
  });

  await Request.create({
    userId: users[0]._id,
    startupId: startup._id,
    domain: 'Digital',
    deviceType: 'Gaming Laptop',
    issueDescription: 'Laptop overheating and shutting down under load.',
    aiDiagnosis: {
      identifiedIssue: 'Clogged cooling vents or dried thermal paste.',
      troubleshootingSteps: ['Check fan airflow', 'Update BIOS and GPU drivers', 'Run thermal diagnostics'],
      precautions: ['Unplug charger before inspecting vents', 'Do not use compressed air too close to fan blades'],
      resolvedByAI: false
    },
    status: 'Pending'
  });

  console.log('Seed Data Inserted Successfully!');
  process.exit();
};

seedData();