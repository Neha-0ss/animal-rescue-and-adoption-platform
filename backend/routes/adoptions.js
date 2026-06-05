const express = require('express');
const router = express.Router();
const Adoption = require('../models/Adoption');
const Animal = require('../models/Animal');
const auth = require('../middleware/auth');
const {
  sendAdoptionEmail,
  sendApprovalEmail,
  sendOutForDeliveryEmail,
  sendDeliveredEmail,
  sendRejectionEmail
} = require('../utils/email');

// Generate tracking ID
function generateTrackingId() {
  return 'PAW' + Date.now().toString().slice(-6) + Math.random().toString(36).slice(2,5).toUpperCase();
}

// Submit adoption request
router.post('/', async (req, res) => {
  try {
    const animal = await Animal.findById(req.body.animalId);
    if (!animal) return res.status(404).json({ message: 'Animal not found' });
    if (animal.status !== 'available') return res.status(400).json({ message: 'Animal is not available' });

    const trackingId = generateTrackingId();
    const fullAddress = `${req.body.address}, ${req.body.city}, ${req.body.state} - ${req.body.pincode}`;

    const adoption = new Adoption({
      ...req.body,
      animalName: animal.name,
      trackingId
    });
    await adoption.save();

    if (req.body.adopterEmail) {
      await sendAdoptionEmail(
        req.body.adopterEmail,
        req.body.adopterName,
        animal.name,
        trackingId,
        fullAddress
      );
    }

    res.status(201).json({ message: 'Adoption request submitted!', adoption, trackingId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all adoptions (admin)
router.get('/', auth, async (req, res) => {
  try {
    const adoptions = await Adoption.find().sort({ createdAt: -1 });
    res.json(adoptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Track by tracking ID (public)
router.get('/track/:trackingId', async (req, res) => {
  try {
    const adoption = await Adoption.findOne({ trackingId: req.params.trackingId });
    if (!adoption) return res.status(404).json({ message: 'Tracking ID not found' });
    res.json(adoption);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update adoption status (admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) return res.status(404).json({ message: 'Not found' });

    const { status, deliveryDate, deliveryAgent, deliveryNotes, agentPhone } = req.body;
    const fullAddress = `${adoption.address}, ${adoption.city}, ${adoption.state} - ${adoption.pincode}`;

    adoption.status = status;
    if (deliveryDate) adoption.deliveryDate = deliveryDate;
    if (deliveryAgent) adoption.deliveryAgent = deliveryAgent;
    if (deliveryNotes) adoption.deliveryNotes = deliveryNotes;
    await adoption.save();

    // Send email based on status
    if (adoption.adopterEmail) {
      if (status === 'approved') {
        await Animal.findByIdAndUpdate(adoption.animalId, { status: 'adopted' });
        await sendApprovalEmail(
          adoption.adopterEmail, adoption.adopterName, adoption.animalName,
          adoption.trackingId, deliveryDate, deliveryAgent
        );
      } else if (status === 'out_for_delivery') {
        await sendOutForDeliveryEmail(
          adoption.adopterEmail, adoption.adopterName, adoption.animalName,
          adoption.trackingId, deliveryAgent, agentPhone, fullAddress
        );
      } else if (status === 'delivered') {
        await sendDeliveredEmail(
          adoption.adopterEmail, adoption.adopterName,
          adoption.animalName, adoption.trackingId
        );
      } else if (status === 'rejected') {
        await sendRejectionEmail(
          adoption.adopterEmail, adoption.adopterName, adoption.animalName
        );
      }
    }

    res.json(adoption);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;