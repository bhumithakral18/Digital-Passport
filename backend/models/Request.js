const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startup: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup', required: true },
  issueDescription: { type: String, required: true },
  aiGuidance: { type: String },
  domain: { type: String, enum: ['Digital', 'Mechanical', 'Electrical'], required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Accepted', 'In Progress', 'Completed', 'Rejected'], 
    default: 'Pending' 
  },
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);