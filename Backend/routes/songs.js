const express = require('express');
const router = express.Router();
const Song = require('../models/Song');

// Security Guard Function
const protect = (req, res, next) => {
  const passwordSentFromBrowser = req.headers['admin-password'];
  const correctPasswordFromEnv = process.env.ADMIN_PASSWORD;

  // This will print in your TERMINAL (not browser)
  console.log("Password from Browser:", passwordSentFromBrowser);
  console.log("Password from .env:", correctPasswordFromEnv);

  if (passwordSentFromBrowser === correctPasswordFromEnv) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized: Incorrect Admin Password" });
  }
};
// 1. GET (Public - No password needed)
router.get('/', async (req, res) => {
  try {
    const allSongs = await Song.find();
    res.json(allSongs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST (Protected)
router.post('/add', protect, async (req, res) => {
  const song = new Song(req.body);
  try {
    const newSong = await song.save();
    res.status(201).json(newSong);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. DELETE (Protected)
router.delete('/:id', protect, async (req, res) => {
  try {
    await Song.findByIdAndDelete(req.params.id);
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;