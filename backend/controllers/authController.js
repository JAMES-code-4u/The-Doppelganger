const User = require('../models/User');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Crash-proof Twilio initialization wrapper
let twilioClient = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_ACCOUNT_SID.startsWith('AC')) {
    twilioClient = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
} else {
    console.log('[SYSTEM NOTICE]: Twilio credentials missing or invalid. Running in LOCAL DEV mode (OTP will log to console).');
}

// Generate 6-Digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Generate OTPs
        const emailOTP = generateOTP();
        const phoneOTP = generateOTP();

        user.currentEmailOTP = emailOTP;
        user.currentPhoneOTP = phoneOTP;
        user.otpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes validation
        await user.save();

        // ALWAYS print OTPs to your server terminal screen so you can log in without real services
        console.log(`\n--- [DOPPELGANGER SECURITY MATRIX] ---`);
        console.log(`TARGET USER ACCESSED: ${email}`);
        console.log(`EMAIL OTP VECTOR    : ${emailOTP}`);
        console.log(`MOBILE OTP VECTOR   : ${phoneOTP}`);
        console.log(`--------------------------------------\n`);

        // Attempt Email send if variables are set
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
            });
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: 'Doppelganger 2FA Verification',
                text: `Your Email verification code is: ${emailOTP}`
            });
        }

        // Send Phone OTP via Twilio SMS ONLY if client initialized successfully
        if (twilioClient && process.env.TWILIO_PHONE_NUMBER) {
            await twilioClient.messages.create({
                body: `Your Doppelganger phone verification code is: ${phoneOTP}`,
                from: process.env.TWILIO_PHONE_NUMBER,
                to: user.phoneNumber
            });
        }

        res.status(200).json({ message: "Two-Factor Authentication codes generated.", userId: user._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.verify2FA = async (req, res) => {
    const { userId, emailOTP, phoneOTP } = req.body;
    try {
        const user = await User.findById(userId);
        if (!user || user.otpExpiry < Date.now()) {
            return res.status(400).json({ error: "OTP expired or invalid user." });
        }

        if (user.currentEmailOTP !== emailOTP || user.currentPhoneOTP !== phoneOTP) {
            return res.status(400).json({ error: "Incorrect verification codes." });
        }

        user.currentEmailOTP = undefined;
        user.currentPhoneOTP = undefined;
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ token, message: "Authentication successful." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};