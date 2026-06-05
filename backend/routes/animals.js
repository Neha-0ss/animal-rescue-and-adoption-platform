const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');
const auth = require('../middleware/auth');

// Get all animals
router.get('/', async (req, res) => {
  try {
    const { species, status, search } = req.query;
    let filter = {};
    if (species) filter.species = species;
    if (status) filter.status = status;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const animals = await Animal.find(filter).sort({ createdAt: -1 });
    res.json(animals);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single animal
router.get('/:id', async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) return res.status(404).json({ message: 'Animal not found' });
    res.json(animal);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add animal (auth required)
router.post('/', auth, async (req, res) => {
  try {
    const animal = new Animal({ ...req.body, addedBy: req.user.id });
    await animal.save();
    res.status(201).json(animal);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update animal
router.put('/:id', auth, async (req, res) => {
  try {
    const animal = await Animal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(animal);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete animal
router.delete('/:id', auth, async (req, res) => {
  try {
    await Animal.findByIdAndDelete(req.params.id);
    res.json({ message: 'Animal removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;