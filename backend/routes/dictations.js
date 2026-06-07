const express = require('express');
const router = express.Router();

// GET /api/dictations - Get all dictations for user
router.get('/', (req, res) => {
  res.json({ message: 'Get dictations - To be implemented' });
});

// POST /api/dictations/upload-audio - Upload audio for dictation
router.post('/upload-audio', (req, res) => {
  res.json({ message: 'Upload audio - To be implemented' });
});

module.exports = router;
