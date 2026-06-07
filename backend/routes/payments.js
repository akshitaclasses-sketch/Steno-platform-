const express = require('express');
const router = express.Router();

// POST /api/payments/create-order - Create Razorpay order
router.post('/create-order', (req, res) => {
  res.json({ message: 'Create payment order - To be implemented' });
});

// POST /api/payments/verify - Verify payment
router.post('/verify', (req, res) => {
  res.json({ message: 'Verify payment - To be implemented' });
});

// POST /api/payments/whatsapp-notify - Send WhatsApp notification
router.post('/whatsapp-notify', (req, res) => {
  res.json({ message: 'WhatsApp notification - To be implemented' });
});

module.exports = router;
