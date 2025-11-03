const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  courseInterest: String,
  phone: String,
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  claimedAt: Date,
  source: { type: String, default: 'public_form' }
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', EnquirySchema);

