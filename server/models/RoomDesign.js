const mongoose = require('mongoose');

const furnitureItemSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: [
        'sofa',
        'armchair',
        'coffee_table',
        'dining_table',
        'chair',
        'bed',
        'side_table',
        'bookshelf',
        'wardrobe',
        'tv_unit',
        'lamp',
        'plant',
        'rug',
        'wall_art',
      ],
    },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'Furniture', trim: true },
    price: { type: Number, default: 0 },
    position: {
      type: [Number],
      default: [0, 0, 0],
    },
    rotationY: { type: Number, default: 0 },
    scale: { type: Number, default: 1 },
    color: { type: String, default: '#C8B8A6' },
  },
  { _id: false }
);

const roomDesignSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Design name is required'], trim: true },
    roomType: {
      type: String,
      default: 'Living Room',
      enum: ['Living Room', 'Bedroom', 'Dining', 'Home Office', 'Studio'],
    },
    style: { type: String, default: 'Modern', trim: true },
    roomConfig: {
      width: { type: Number, default: 10 },
      depth: { type: Number, default: 8 },
      wallColor: { type: String, default: '#F4F0EA' },
      floorColor: { type: String, default: '#C7A984' },
    },
    items: {
      type: [furnitureItemSchema],
      default: [],
    },
    estimatedTotal: { type: Number, default: 0 },
    isPublic: { type: Boolean, default: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RoomDesign', roomDesignSchema);
