const express = require('express');
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');
const mongoose = require('mongoose');
const router = express.Router();

// Public form (no auth)
router.post('/public', async (req, res) => {
  try {
    const { name, email, courseInterest, phone } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'Name & email required' });
    const enquiry = await Enquiry.create({ name, email, courseInterest, phone });
    res.status(201).json(enquiry);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// Fetch unclaimed leads
router.get('/unclaimed', auth, async (req, res) => {
  const leads = await Enquiry.find({ claimedBy: null });
  res.json(leads);
});

// Claim a lead
router.post('/:id/claim', auth, async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });

  const enquiry = await Enquiry.findOneAndUpdate(
    { _id: id, claimedBy: null },
    { claimedBy: req.user.id, claimedAt: new Date() },
    { new: true }
  );

  if (!enquiry) return res.status(400).json({ message: 'Already claimed or not found' });
  res.json({ message: 'Lead claimed', enquiry });
});

// Get claimed leads
router.get('/claimed', auth, async (req, res) => {
  const leads = await Enquiry.find({ claimedBy: req.user.id });
  res.json(leads);
});

module.exports = router;

