const express = require('express');
const Consultation = require('../models/Consultation');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { fullName, email, roomType, budgetRange, preferredDate, notes } = req.body;
    if (!fullName || !email || !roomType || !budgetRange || !preferredDate) {
      return res.status(400).json({ message: 'Please complete all required fields' });
    }
    const consultation = await Consultation.create({
      user: req.user ? req.user._id : null,
      fullName,
      email,
      roomType,
      budgetRange,
      preferredDate,
      notes: notes || '',
    });
    res.status(201).json(consultation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/mine', protect, async (req, res) => {
  try {
    const list = await Consultation.find({
      $or: [{ user: req.user._id }, { email: req.user.email }],
    }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
