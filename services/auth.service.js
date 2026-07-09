const axios = require("axios");

const {

    HUBSPOT_CLIENT_ID,

    HUBSPOT_CLIENT_SECRET,

    HUBSPOT_REDIRECT_URI

} = require("../config/env");

const {

    HUBSPOT_OAUTH_URL,

    HUBSPOT_TOKEN_URL

} = require("../config/constants");

const getInstallUrl = () => {

    return (

        `${HUBSPOT_OAUTH_URL}` +

        `?client_id=${HUBSPOT_CLIENT_ID}` +

        `&redirect_uri=${encodeURIComponent(HUBSPOT_REDIRECT_URI)}` +

        `&scope=` +

        encodeURIComponent(
            "oauth crm.objects.contacts.read crm.objects.contacts.write"
        )

    );

};

const exchangeCodeForToken = async (

    code

) => {

    const response = await axios.post(

        HUBSPOT_TOKEN_URL,

        new URLSearchParams({

            grant_type: "authorization_code",

            client_id: HUBSPOT_CLIENT_ID,

            client_secret: HUBSPOT_CLIENT_SECRET,

            redirect_uri: HUBSPOT_REDIRECT_URI,

            code

        }),

        {

            headers: {

                "Content-Type":

                    "application/x-www-form-urlencoded"

            }

        }

    );

    return response.data;

};

module.exports = {

    getInstallUrl,

    exchangeCodeForToken

};