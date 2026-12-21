const express = require('express');
const Space = require('../models/Space');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/user/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedSpaces');
    res.json(user.savedSpaces || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { search, roomType, style } = req.query;
    const filter = {};
    if (roomType && roomType !== 'All') filter.roomType = roomType;
    if (style && style !== 'All') filter.style = style;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    const spaces = await Space.find(filter).sort({ createdAt: -1 });
    res.json(spaces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const space = await Space.findById(req.params.id);
    if (!space) return res.status(404).json({ message: 'Space not found' });
    res.json(space);
  } catch (_err) {
    res.status(400).json({ message: 'Invalid space ID' });
  }
});

router.post('/:id/save', protect, async (req, res) => {
  try {
    const space = await Space.findById(req.params.id);
    if (!space) return res.status(404).json({ message: 'Space not found' });
    const user = await User.findById(req.user._id);
    const idStr = space._id.toString();
    const exists = user.savedSpaces.some((s) => s.toString() === idStr);
    if (exists) {
      user.savedSpaces = user.savedSpaces.filter((s) => s.toString() !== idStr);
      space.likesCount = Math.max(0, space.likesCount - 1);
    } else {
      user.savedSpaces.push(space._id);
      space.likesCount += 1;
    }
    await user.save();
    await space.save();
    res.json({ saved: !exists, likesCount: space.likesCount, savedSpaces: user.savedSpaces });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
