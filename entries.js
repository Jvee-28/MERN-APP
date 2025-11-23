const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const JournalEntry = require('../models/JournalEntry');

// Create entry
router.post('/', auth, async (req, res, next) => {
  try {
    const payload = { ...req.body, user: req.user._id };
    const entry = await JournalEntry.create(payload);
    res.status(201).json(entry);
  } catch(err){ next(err); }
});

// List entries (user only)
router.get('/', auth, async (req, res, next) => {
  try {
    const { limit=20, page=1, startDate, endDate, mood } = req.query;
    const q = { user: req.user._id };
    if(startDate || endDate) q.createdAt = {};
    if(startDate) q.createdAt.$gte = new Date(startDate);
    if(endDate) q.createdAt.$lte = new Date(endDate);
    if(mood) q.mood = mood;
    const entries = await JournalEntry.find(q).sort({ createdAt: -1 }).skip((page-1)*limit).limit(Number(limit));
    res.json(entries);
  } catch(err){ next(err); }
});

// Get single entry
router.get('/:id', auth, async (req, res, next) => {
  try {
    const entry = await JournalEntry.findOne({ _id: req.params.id, user: req.user._id });
    if(!entry) return res.status(404).json({ error: 'Not found' });
    res.json(entry);
  } catch(err){ next(err); }
});

// Update
router.put('/:id', auth, async (req, res, next) => {
  try {
    const entry = await JournalEntry.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
    if(!entry) return res.status(404).json({ error: 'Not found' });
    res.json(entry);
  } catch(err){ next(err); }
});

// Delete
router.delete('/:id', auth, async (req, res, next) => {
  try {
    await JournalEntry.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.status(204).send();
  } catch(err){ next(err); }
});

module.exports = router;
