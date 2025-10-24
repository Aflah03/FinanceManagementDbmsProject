const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Contribution = require('../models/Contribution');
const Expense = require('../models/Expense');

// Get summary with total funds, expenses, and students who haven't contributed
router.get('/', async (req, res) => {
  try {
    // Calculate total contributions
    const contributions = await Contribution.find();
    const totalFunds = contributions.reduce((sum, contrib) => sum + contrib.amount, 0);

    // Calculate total expenses
    const expenses = await Expense.find();
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    // Calculate balance
    const balance = totalFunds - totalExpenses;

    // Get all students
    const allStudents = await Student.find({ role: 'student' });

    // Get students who have contributed
    const contributedStudentIds = [...new Set(contributions.map(c => c.student_id.toString()))];

    // Find students who haven't contributed
    const studentsNotContributed = allStudents.filter(
      student => !contributedStudentIds.includes(student._id.toString())
    );

    res.json({
      totalFunds,
      totalExpenses,
      balance,
      totalStudents: allStudents.length,
      studentsContributed: contributedStudentIds.length,
      studentsNotContributed: studentsNotContributed.map(s => ({
        _id: s._id,
        name: s.name,
        roll_no: s.roll_no,
        hostel: s.hostel,
        contact: s.contact
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
