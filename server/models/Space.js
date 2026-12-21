const mongoose = require('mongoose');

const spaceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    roomType: { type: String, required: true },
    style: { type: String, required: true },
    imageUrl: { type: String, required: true, trim: true },
    estimatedBudget: { type: Number, default: 0 },
    areaSqFt: { type: Number, default: 0 },
    colorPalette: { type: [String], default: [] },
    designerName: { type: String, default: 'Dream Space Studio', trim: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    likesCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Space', spaceSchema);
