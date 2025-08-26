const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  tags: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Work',
      'Personal',
      'Learning',
      'Ideas',
      'Journal',
      'Other'
    ]
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
noteSchema.index({ userId: 1, createdAt: -1 });
noteSchema.index({ userId: 1, category: 1 });
noteSchema.index({ userId: 1, title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('Note', noteSchema);
