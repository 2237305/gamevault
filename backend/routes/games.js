const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const requireAuth = require('../middleware/requireAuth');

// GET /api/games — public, with optional filtering & sorting
router.get('/', async (req, res) => {
  try {
    const { search, genre, sort } = req.query;

    // Build filter
    const filter = {};
    if (genre && genre !== 'All') filter.genre = genre;
    if (search) {
      const q = new RegExp(search, 'i');
      filter.$or = [{ title: q }, { developer: q }, { genre: q }];
    }

    // Build sort
    let sortObj = { rating: -1 }; // default
    if (sort) {
      const [field, dir] = sort.split('-');
      const direction = dir === 'asc' ? 1 : -1;
      sortObj = { [field]: direction };
    }

    const games = await Game.find(filter)
      .sort(sortObj)
      .populate('createdBy', 'name');

    res.json(games);
  } catch (err) {
    console.error('Get games error:', err);
    res.status(500).json({ message: 'Failed to fetch games.' });
  }
});

// GET /api/games/:id — single game
router.get('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id).populate('createdBy', 'name');
    if (!game) return res.status(404).json({ message: 'Game not found.' });
    res.json(game);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch game.' });
  }
});

// POST /api/games — create (auth required)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, genre, platform, year, rating, price, developer, copies } = req.body;

    if (!title || !genre || !platform || !year || rating == null || price == null || !developer)
      return res.status(400).json({ message: 'All required fields must be provided.' });

    const game = await Game.create({
      title, genre, platform, year, rating, price, developer,
      copies: copies || 0,
      createdBy: req.session.userId, // link to logged-in user
    });

    await game.populate('createdBy', 'name');
    res.status(201).json(game);
  } catch (err) {
    console.error('Create game error:', err);
    if (err.name === 'ValidationError')
      return res.status(400).json({ message: err.message });
    res.status(500).json({ message: 'Failed to create game.' });
  }
});

// PUT /api/games/:id — update (auth + ownership required)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { title, genre, platform, year, rating, price, developer, copies } = req.body;

    // ── MANDATORY: Mongoose query checks ownership (createdBy === session user)
    const game = await Game.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.session.userId },
      { title, genre, platform, year, rating, price, developer, copies },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name');

    if (!game)
      return res.status(403).json({
        message: 'Game not found or you are not authorized to edit it.',
      });

    res.json(game);
  } catch (err) {
    console.error('Update game error:', err);
    if (err.name === 'ValidationError')
      return res.status(400).json({ message: err.message });
    res.status(500).json({ message: 'Failed to update game.' });
  }
});

// DELETE /api/games/:id — delete (auth + ownership required)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    // ── MANDATORY: Mongoose query checks ownership (createdBy === session user)
    const game = await Game.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.session.userId,
    });

    if (!game)
      return res.status(403).json({
        message: 'Game not found or you are not authorized to delete it.',
      });

    res.json({ message: 'Game deleted successfully.', id: req.params.id });
  } catch (err) {
    console.error('Delete game error:', err);
    res.status(500).json({ message: 'Failed to delete game.' });
  }
});

module.exports = router;
