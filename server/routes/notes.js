const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// Get all notes for a user
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    
    let query = { userId: req.user._id };
    
    if (search) {
      query.$text = { $search: search };
    }
    
    if (category) {
      query.category = category;
    }
    
    const notes = await Note.find(query).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new note
router.post('/', async (req, res) => {
  try {
    const note = new Note({
      ...req.body,
      userId: req.user._id
    });
    const newNote = await note.save();
    res.status(201).json(newNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a note
router.put('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json(note);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a note
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get note statistics for a user
router.get('/stats', async (req, res) => {
  try {
    const totalNotes = await Note.countDocuments({ userId: req.user._id });
    
    const categoryStats = await Note.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    const recentNotes = await Note.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('title updatedAt');
    
    res.json({
      totalNotes,
      categoryStats,
      recentNotes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
