const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/register', async (req, res) => {
  try {
    const { username, phone, email } = req.body;
    if (!username || !phone || !email) return res.status(400).json({ error: 'missing' });
    const user = new User({ username, phone, email });
    await user.save();
    res.json({ ok: true, userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server' });
  }
});

module.exports = router;