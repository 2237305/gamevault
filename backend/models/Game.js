const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 100,
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    enum: ['RPG', 'Action', 'Roguelike', 'Metroidvania', 'Simulation', 'Platformer', 'Other'],
  },
  platform: {
    type: String,
    required: [true, 'Platform is required'],
    enum: ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile', 'Cross-platform'],
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: 1970,
    max: new Date().getFullYear() + 2,
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: 0,
    max: 10,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  developer: {
    type: String,
    required: [true, 'Developer is required'],
    trim: true,
    maxlength: 100,
  },
  copies: {
    type: Number,
    default: 0,
    min: 0,
  },
  // ── MANDATORY: reference to the User who created this record ──────────────
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Game', gameSchema);
