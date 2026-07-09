const twilio = require("twilio");

const {

    TWILIO_ACCOUNT_SID,

    TWILIO_AUTH_TOKEN,

    TWILIO_PHONE_NUMBER

} = require("../config/env");

const client = twilio(

    TWILIO_ACCOUNT_SID,

    TWILIO_AUTH_TOKEN

);

const sendMessage = async (to, message) => {

    return await client.messages.create({

        body: message,

        from: TWILIO_PHONE_NUMBER,

        to

    });

};

module.exports = {

    sendMessage

};