require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const passport = require('passport'); // 1. Import Passport here

const authRoutes = require('./routes/auth');
const cloneRoutes = require('./routes/clone');

// 2. Initialize the Express application instance FIRST
const app = express();

// 3. Mount basic middleware layers
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
    .split(',')
    .map(origin => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
}));
app.use(express.json());

// Health check endpoint for Render
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// 4. Initialize Passport security middleware AFTER app is defined
app.use(passport.initialize());
require('./config/passport')(passport);

// 5. Register application routing modules
app.use('/api/auth', authRoutes);
// Securing your cloning engine with JWT validation
app.use('/api/clone', passport.authenticate('jwt', { session: false }), cloneRoutes);

// 6. Connect to your MongoDB Atlas Instance
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('[DATABASE]: Connection successfully established.'))
    .catch(err => console.error('[DATABASE CRITICAL ERROR]:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`[SERVER ACTIVE]: Listening on core channel port ${PORT}`);
});