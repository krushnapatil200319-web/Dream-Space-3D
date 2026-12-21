const express = require('express');
const RoomDesign = require('../models/RoomDesign');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/designs/mine
router.get('/mine', protect, async (req, res) => {
  try {
    const designs = await RoomDesign.find({ author: req.user._id }).sort({ updatedAt: -1 });
    res.json(designs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/designs (public templates & community rooms)
router.get('/', async (_req, res) => {
  try {
    const designs = await RoomDesign.find({ isPublic: true })
      .populate('author', 'name')
      .sort({ updatedAt: -1 });
    res.json(designs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/designs/:id
router.get('/:id', async (req, res) => {
  try {
    const design = await RoomDesign.findById(req.params.id).populate('author', 'name');
    if (!design) return res.status(404).json({ message: 'Design not found' });
    res.json(design);
  } catch (_err) {
    res.status(400).json({ message: 'Invalid design ID' });
  }
});

// POST /api/designs
router.post('/', protect, async (req, res) => {
  try {
    const { name, roomType, style, roomConfig, items, isPublic } = req.body;
    if (!name) return res.status(400).json({ message: 'Design name is required' });

    const safeItems = Array.isArray(items) ? items : [];
    const estimatedTotal = safeItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

    const design = await RoomDesign.create({
      name,
      roomType: roomType || 'Living Room',
      style: style || 'Modern',
      roomConfig: roomConfig || undefined,
      items: safeItems,
      estimatedTotal,
      isPublic: isPublic !== undefined ? Boolean(isPublic) : true,
      author: req.user._id,
    });

    res.status(201).json(design);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/designs/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const design = await RoomDesign.findById(req.params.id);
    if (!design) return res.status(404).json({ message: 'Design not found' });
    if (design.author && design.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this design' });
    }

    const { name, roomType, style, roomConfig, items, isPublic } = req.body;
    if (name !== undefined) design.name = name;
    if (roomType !== undefined) design.roomType = roomType;
    if (style !== undefined) design.style = style;
    if (roomConfig !== undefined) design.roomConfig = roomConfig;
    if (Array.isArray(items)) {
      design.items = items;
      design.estimatedTotal = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    }
    if (isPublic !== undefined) design.isPublic = Boolean(isPublic);

    await design.save();
    res.json(design);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/designs/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const design = await RoomDesign.findById(req.params.id);
    if (!design) return res.status(404).json({ message: 'Design not found' });
    if (design.author && design.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this design' });
    }
    await design.deleteOne();
    res.json({ message: 'Design deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
