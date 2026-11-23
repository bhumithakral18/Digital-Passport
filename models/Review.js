const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Request', required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup', required: true },
  ratings: {
    technicalExpertise: { type: Number, min: 1, max: 5, required: true },
    affordability: { type: Number, min: 1, max: 5, required: true },
    speed: { type: Number, min: 1, max: 5, required: true },
    problemResolution: { type: Number, min: 1, max: 5, required: true },
    satisfaction: { type: Number, min: 1, max: 5, required: true }
  },
  overallRating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);