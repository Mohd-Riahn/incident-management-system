const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  incidentId: {
    type: String,
    required: true,
    unique: true
  },
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reporterName: {
    type: String,
    required: true
  },
  incidentDetails: {
    type: String,
    required: true,
    trim: true
  },
  reportedDate: {
    type: Date,
    default: Date.now
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    required: true
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Closed'],
    default: 'Open'
  }
}, {
  timestamps: true
});

// Generate unique incident ID
incidentSchema.statics.generateIncidentId = function() {
  const randomNumber = Math.floor(10000 + Math.random() * 90000);
  const currentYear = new Date().getFullYear();
  return `FW${randomNumber}${currentYear}`;
};

module.exports = mongoose.model('Incident', incidentSchema);
