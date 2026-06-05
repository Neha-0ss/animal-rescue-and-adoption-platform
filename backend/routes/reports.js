const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const auth = require('../middleware/auth');
const { sendReportEmail } = require('../utils/email');

router.post('/', async (req, res) => {
  try {
    const report = new Report(req.body);
    await report.save();
    if (req.body.reporterEmail) {
      await sendReportEmail(req.body.reporterEmail, req.body.reporterName, req.body.location);
    }
    res.status(201).json({ message: 'Report submitted!', report });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;