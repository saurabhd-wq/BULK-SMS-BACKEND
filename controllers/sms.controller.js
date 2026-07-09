const { sendMessage } = require("../services/twilio.service");

const sendSMS = async (req, res) => {

    try {

        const { contacts, message } = req.body;

        if (!contacts || contacts.length === 0) {

            return res.status(400).json({

                success: false,

                message: "Please select at least one contact."

            });

        }

        if (!message) {

            return res.status(400).json({

                success: false,

                message: "Message is required."

            });

        }

        const results = [];

        for (const contact of contacts) {

            const phone =

                contact.properties.phone ||

                contact.properties.mobilephone;

            if (!phone) {

                results.push({

                    name: `${contact.properties.firstname || ""} ${contact.properties.lastname || ""}`,

                    status: "Skipped",

                    reason: "No phone number"

                });

                continue;

            }

            // Twilio call next step me enable karenge

            try {

                const sms = await sendMessage(

                    phone,

                    message

                );

                results.push({

                    name: `${contact.properties.firstname || ""} ${contact.properties.lastname || ""}`,

                    phone,

                    sid: sms.sid,

                    status: sms.status

                });

            }

            catch (err) {

                results.push({

                    name: `${contact.properties.firstname || ""} ${contact.properties.lastname || ""}`,

                    phone,

                    status: "Failed",

                    error: err.message

                });

            }

        }

        return res.json({

            success: true,

            message: `${results.length} contacts processed.`,

            results

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    sendSMS

};