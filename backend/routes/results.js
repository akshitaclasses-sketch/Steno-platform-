const express = require('express');
const router = express.Router();

// POST /api/results/submit - Submit transcription
router.post('/submit', (req, res) => {
  res.json({ message: 'Submit transcription - To be implemented' });
});

// GET /api/results - Get user results
router.get('/', (req, res) => {
  res.json({ message: 'Get results - To be implemented' });
});

module.exports = router;
