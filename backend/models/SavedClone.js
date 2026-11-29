const mongoose = require('mongoose');

const SavedCloneSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    targetUrl: {
        type: String,
        required: true
    },
    customHtml: {
        type: String,
        required: true
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Create a compound index so a user can have exactly one unique saved configuration per URL root
SavedCloneSchema.index({ userId: 1, targetUrl: 1 }, { unique: true });

module.exports = mongoose.model('SavedClone', SavedCloneSchema);