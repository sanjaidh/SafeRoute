const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  type: {
    type: String,
    enum: ['unsafe', 'poor_lighting', 'suspicious_activity'],
    required: true
  },
  description: {
    type: String,
    maxlength: 500,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  verified: {
    type: Boolean,
    default: false
  }
});

// Index for geospatial queries
reportSchema.index({ 'location.lat': 1, 'location.lng': 1 });

module.exports = mongoose.model('Report', reportSchema);
