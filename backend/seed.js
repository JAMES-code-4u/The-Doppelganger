require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdminUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        // Wipe existing testing accounts to prevent duplication errors
        await User.deleteMany({ email: 'admin@matrix.com' });

        const testUser = new User({
            email: 'admin@matrix.com',
            password: 'Password123!', // Automatically hashes during .save() hook
            phoneNumber: '+1234567890' // Format matched to real SMS parameters
        });

        await testUser.save();
        console.log('[SEED MATRIX SUCCESS]: Admin access injected. ID: admin@matrix.com / Pass: Password123!');
        process.exit(0);
    } catch (err) {
        console.error('[SEED MATRIX FAILURE]:', err);
        process.exit(1);
    }
};

seedAdminUser();