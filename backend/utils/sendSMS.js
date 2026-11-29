const twilio = require('twilio');

const sendSMS = async (to, body) => {
    try {
        const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        const message = await client.messages.create({
            body: body,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        });
        return message.sid;
    } catch (error) {
        console.error('[TWILIO COMPONENT ERROR]: Dispatch failed ->', error.message);
        throw new Error('Failed to send mobile verification token.');
    }
};

module.exports = sendSMS;