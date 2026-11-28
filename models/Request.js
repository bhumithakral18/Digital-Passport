const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup' },
  domain: {
    type: String,
    enum: ['Digital', 'Mechanical', 'Electrical'],
    required: true
  },
  deviceType: { type: String, required: true },
  issueDescription: { type: String, required: true },
  attachments: [{ type: String }],
  aiDiagnosis: {
    identifiedIssue: String,
    troubleshootingSteps: [String],
    precautions: [String],
    resolvedByAI: { type: Boolean, default: false }
  },
  status: {
    type: String,
    enum: ['AI_Resolved', 'Pending', 'Accepted', 'In_Progress', 'Completed', 'Rejected'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);