const mongoose = require('mongoose');

const savedPropertySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  savedAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure a user can't save the same property twice
savedPropertySchema.index({ userId: 1, propertyId: 1 }, { unique: true });

module.exports = mongoose.model('SavedProperty', savedPropertySchema);

