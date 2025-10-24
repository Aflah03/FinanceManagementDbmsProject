const mongoose = require('mongoose');

const contributionSchema = new mongoose.Schema({
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  mode_of_payment: {
    type: String,
    enum: ['UPI', 'Cash', 'Bank'],
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contribution', contributionSchema);
