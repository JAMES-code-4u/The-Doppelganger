// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const { login, verify2FA } = require('../controllers/authController');

router.post('/login', login);
router.post('/verify-2fa', verify2FA);


module.exports = router;