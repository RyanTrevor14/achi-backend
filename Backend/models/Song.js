const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
  title: String,
  file: String,
  cover: String,
  desc: String,
  priceUGX: { type: Number, default: 2000 }, // For local Mobile Money sales
  bandcampLink: String // The direct link to the song on Bandcamp
});

module.exports = mongoose.model('Song', SongSchema);