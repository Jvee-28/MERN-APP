const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const JournalEntry = require('../models/JournalEntry');

// Simple SDG3 analytics endpoint - requires auth and admin role
router.get('/sdg3', auth, async (req, res, next) => {
  try {
    if(req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const { start, end } = req.query;
    const startDate = start ? new Date(start) : new Date(Date.now() - 1000*60*60*24*30);
    const endDate = end ? new Date(end) : new Date();
    // Only include entries where user consented and isPrivate === false
    const pipeline = [
      { $match: { isPrivate: false, createdAt: { $gte: startDate, $lte: endDate } } },
      { $group: {
          _id: null,
          count: { $sum: 1 },
          avgMood: { $avg: '$moodScore' }
      }},
      { $project: { _id: 0, entriesCount: '$count', avgMoodScore: '$avgMood' } }
    ];
    const result = await JournalEntry.aggregate(pipeline);
    const symptomAgg = await JournalEntry.aggregate([
      { $match: { isPrivate: false, createdAt: { $gte: startDate, $lte: endDate } } },
      { $unwind: '$symptoms' },
      { $group: { _id: '$symptoms', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    // Apply a simple k-anonymity threshold (k=5)
    const k = 5;
    const filteredSymptoms = symptomAgg.filter(s => s.count >= k).map(s => ({ symptom: s._id, count: s.count }));
    res.json({ snapshot: result[0] || { entriesCount:0, avgMoodScore:null }, topSymptoms: filteredSymptoms });
  } catch(err){ next(err); }
});

module.exports = router;
