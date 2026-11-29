const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('[DATABASE VECTOR]: Connection stream synchronized.');
    } catch (error) {
        console.error('[DATABASE CONNECTION REJECTED]:', error.message);
        process.exit(1); // Kill process execution on connection loss
    }
};

module.exports = connectDB;