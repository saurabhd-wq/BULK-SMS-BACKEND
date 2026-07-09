require("dotenv").config();

module.exports = {

    PORT: process.env.PORT,

    NODE_ENV: process.env.NODE_ENV,

    FRONTEND_URL: process.env.FRONTEND_URL,

    MONGODB_URI: process.env.MONGODB_URI,

    JWT_SECRET: process.env.JWT_SECRET,

    HUBSPOT_CLIENT_ID: process.env.HUBSPOT_CLIENT_ID,

    HUBSPOT_CLIENT_SECRET: process.env.HUBSPOT_CLIENT_SECRET,

    HUBSPOT_REDIRECT_URI: process.env.HUBSPOT_REDIRECT_URI,

    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID,

    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,

    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER

};