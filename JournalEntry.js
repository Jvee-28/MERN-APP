const mongoose = require('mongoose');

const JournalEntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  title: { type: String, trim: true },
  body: { type: String, required: true },
  mood: { type: String, enum: ['very-negative','negative','neutral','positive','very-positive'], default: 'neutral' },
  moodScore: { type: Number, min:0, max:10 },
  symptoms: [{ type: String }],
  interventions: [{ type: String }],
  severity: { type: Number, min:0, max:10 },
  isPrivate: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now },
  metadata: { type: Object }
});

JournalEntrySchema.pre('save', function(next){ this.updatedAt = Date.now(); next(); });

module.exports = mongoose.model('JournalEntry', JournalEntrySchema);
