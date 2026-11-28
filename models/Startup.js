const mongoose = require('mongoose');

const startupSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  domain: {
    type: String,
    enum: ['Digital', 'Mechanical', 'Electrical'],
    required: true
  },
  description: { type: String, required: true },
  services: [{ type: String }],
  pricingRange: { type: String },
  location: { type: String, required: true },
  certifications: [{ type: String }],
  projects: [{ title: String, summary: String }],
  isVerified: { type: Boolean, default: false },
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  govtInvitations: [{
    department: String,
    challengeTitle: String,
    status: { type: String, enum: ['Pending', 'Accepted', 'Declined'], default: 'Pending' },
    invitedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Startup', startupSchema);