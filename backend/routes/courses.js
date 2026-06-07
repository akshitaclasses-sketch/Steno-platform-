const express = require('express');
const router = express.Router();

// GET /api/courses - Get all courses
router.get('/', (req, res) => {
  res.json({ message: 'Get all courses - To be implemented' });
});

// POST /api/courses - Create new course (Admin)
router.post('/', (req, res) => {
  res.json({ message: 'Create course - To be implemented' });
});

// GET /api/courses/:id - Get course details
router.get('/:id', (req, res) => {
  res.json({ message: 'Get course details - To be implemented' });
});

module.exports = router;
