const mongoose = require('mongoose');

const AdoptionSchema = new mongoose.Schema({
  animalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Animal', required: true },
  animalName: String,

  // Adopter Info
  adopterName: { type: String, required: true },
  adopterEmail: { type: String, required: true },
  adopterPhone: { type: String, required: true },

  // Delivery Address
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },
  landmark: String,

  // Adoption Info
  reason: String,
  hasOtherPets: { type: String, enum: ['yes', 'no'], default: 'no' },
  homeType: { type: String, enum: ['apartment', 'house', 'villa', 'other'], default: 'house' },
  hasChildren: { type: String, enum: ['yes', 'no'], default: 'no' },

  // Status Flow
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'out_for_delivery', 'delivered'],
    default: 'pending'
  },

  // Delivery Info
  deliveryDate: Date,
  deliveryNotes: String,
  deliveryAgent: String,
  trackingId: String,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Adoption', AdoptionSchema);