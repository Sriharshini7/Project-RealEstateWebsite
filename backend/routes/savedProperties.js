const express = require('express');
const router = express.Router();
const SavedProperty = require('../models/SavedProperty');

// POST save property
router.post('/', async (req, res) => {
  try {
    const { userId, propertyId } = req.body;
    
    // Check if already saved
    const existing = await SavedProperty.findOne({ userId, propertyId });
    if (existing) {
      return res.status(400).json({ error: 'Property already saved' });
    }
    
    const savedProperty = new SavedProperty({ userId, propertyId });
    await savedProperty.save();
    res.status(201).json(savedProperty);
  } catch (error) {
    console.error('Error saving property:', error);
    res.status(400).json({ error: error.message });
  }
});

// GET all saved properties for a user
router.get('/:userId', async (req, res) => {
  try {
    const savedProperties = await SavedProperty.find({ userId: req.params.userId })
      .populate('propertyId')
      .sort({ savedAt: -1 });
    res.json(savedProperties);
  } catch (error) {
    console.error('Error fetching saved properties:', error);
    res.status(500).json({ error: 'Error fetching saved properties' });
  }
});

// DELETE unsave property
router.delete('/:userId/:propertyId', async (req, res) => {
  try {
    const savedProperty = await SavedProperty.findOneAndDelete({
      userId: req.params.userId,
      propertyId: req.params.propertyId
    });
    
    if (!savedProperty) {
      return res.status(404).json({ error: 'Saved property not found' });
    }
    
    res.json({ message: 'Property unsaved successfully' });
  } catch (error) {
    console.error('Error unsaving property:', error);
    res.status(500).json({ error: 'Error unsaving property' });
  }
});

// GET check if property is saved
router.get('/:userId/:propertyId/check', async (req, res) => {
  try {
    const savedProperty = await SavedProperty.findOne({
      userId: req.params.userId,
      propertyId: req.params.propertyId
    });
    
    res.json({ isSaved: !!savedProperty });
  } catch (error) {
    console.error('Error checking saved property:', error);
    res.status(500).json({ error: 'Error checking saved property' });
  }
});

module.exports = router;

