const mongoose = require('mongoose');

const cloneSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetUrl: { type: String, required: true },
    replicationDepth: { type: String, enum: ['frontend', 'backend', 'whole'], required: true },
    clonedAt: { type: Date, default: Date.now },
    storagePath: { type: String } // Keeps record of where the visual artifact is located
});

module.exports = mongoose.model('Clone', cloneSchema);