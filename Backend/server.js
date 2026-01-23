require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors({
    origin: 'https://achimusic.netlify.app'
}));
app.use(express.json());

// 1. Database Schema (The Blueprint)
const SongSchema = new mongoose.Schema({
  title: String,
  file: String,
  cover: String,
  desc: String,
  priceUGX: Number,
  bandcampLink: String
});
const Song = mongoose.model('Song', SongSchema, 'songs');

// 2. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ DB Error:", err));

// 3. Routes (The Addresses)
app.get('/api/songs', async (req, res) => {
  const allSongs = await Song.find();
  res.json(allSongs);
});

app.post('/api/songs/add', async (req, res) => {
  if (req.headers['admin-password'] !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Wrong Password" });
  }
  const newSong = new Song(req.body);
  await newSong.save();
  res.status(201).json(newSong);
});

// 4. Start
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));
