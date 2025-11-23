const mongoose = require('mongoose');
const AnalyticsSnapshotSchema = new mongoose.Schema({
  periodStart: Date,
  periodEnd: Date,
  entriesCount: Number,
  avgMoodScore: Number,
  topSymptoms: [{ symptom: String, count: Number }],
  generatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('AnalyticsSnapshot', AnalyticsSnapshotSchema);
