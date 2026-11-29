// backend/routes/clone.js
const express = require('express');
const router = express.Router();
const { cloneSystem } = require('../controllers/cloneController');

// Secure route to pass requests into the Puppeteer engine
router.post('/', cloneSystem);

module.exports = router;