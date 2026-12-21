const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    roomType: { type: String, required: true, trim: true },
    budgetRange: { type: String, required: true, trim: true },
    preferredDate: { type: String, required: true },
    notes: { type: String, default: '', trim: true },
    status: { type: String, enum: ['Pending', 'Scheduled', 'Completed'], default: 'Pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Consultation', consultationSchema);
