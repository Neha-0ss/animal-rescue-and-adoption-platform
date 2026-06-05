const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  reporterName: { type: String, required: true },
  reporterEmail: String,
  reporterPhone: String,
  animalType: String,
  description: { type: String, required: true },
  location: { type: String, required: true },
  urgency: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' },
  imageUrl: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);