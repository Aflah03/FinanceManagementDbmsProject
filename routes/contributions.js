const express = require('express');
const router = express.Router();
const Contribution = require('../models/Contribution');
const Student = require('../models/Student');

// Get all contributions
router.get('/', async (req, res) => {
  try {
    const contributions = await Contribution.find()
      .populate('student_id', 'name roll_no')
      .sort({ date: -1 });
    res.json(contributions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a single contribution
router.get('/:id', async (req, res) => {
  try {
    const contribution = await Contribution.findById(req.params.id)
      .populate('student_id', 'name roll_no');
    if (!contribution) {
      return res.status(404).json({ message: 'Contribution not found' });
    }
    res.json(contribution);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a contribution
router.post('/', async (req, res) => {
  const contribution = new Contribution({
    student_id: req.body.student_id,
    amount: req.body.amount,
    mode_of_payment: req.body.mode_of_payment,
    date: req.body.date || Date.now()
  });

  try {
    const newContribution = await contribution.save();
    const populatedContribution = await Contribution.findById(newContribution._id)
      .populate('student_id', 'name roll_no');
    res.status(201).json(populatedContribution);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a contribution
router.delete('/:id', async (req, res) => {
  try {
    const contribution = await Contribution.findById(req.params.id);
    if (!contribution) {
      return res.status(404).json({ message: 'Contribution not found' });
    }
    await Contribution.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contribution deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
