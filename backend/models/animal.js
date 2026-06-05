const mongoose = require('mongoose');

const AnimalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  species: { type: String, required: true }, // dog, cat, bird, etc.
  breed: String,
  age: String,
  gender: { type: String, enum: ['male', 'female', 'unknown'] },
  description: String,
  status: { type: String, enum: ['available', 'adopted', 'fostered'], default: 'available' },
  imageUrl: String,
  location: String,
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Animal', AnimalSchema);