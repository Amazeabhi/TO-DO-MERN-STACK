// backend/utils/sendSMS.js
const twilio = require('twilio');

const client = new twilio(process.env.SMS_API_KEY, process.env.SMS_API_SECRET);

// backend/utils/sendSMS.js
// Dummy function since we are skipping phone OTP
const sendSMS = async (to, body) => {
  console.log(`Skipping SMS send. Would send to ${to}: ${body}`);
};

module.exports = sendSMS;
