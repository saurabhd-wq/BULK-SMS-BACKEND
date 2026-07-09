const axios = require("axios");

const {
    HUBSPOT_CONTACTS_URL
} = require("../config/constants");

const {
    getAccessToken
} = require("./token.service");

const getHubSpotContacts = async () => {

    const accessToken = getAccessToken();

    if (!accessToken) {

        throw new Error(
            "HubSpot app is not connected."
        );

    }

    const response = await axios.get(

        `${HUBSPOT_CONTACTS_URL}?limit=100&properties=firstname,lastname,email,phone,mobilephone`,

        {

            headers: {

                Authorization: `Bearer ${accessToken}`

            }

        }

    );

    return response.data.results;

};

module.exports = {

    getHubSpotContacts

};  