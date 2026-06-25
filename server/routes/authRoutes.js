const express = require('express');
const router = express.Router();

// Mock Auth logic
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  // Mock login
  res.json({
    _id: '123',
    name: 'Test User',
    email: email,
    token: 'mock-jwt-token'
  });
});

module.exports = router;
