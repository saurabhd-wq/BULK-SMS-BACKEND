const {

    getHubSpotContacts

} = require("./hubspot.service");

const getContacts = async () => {

    return await getHubSpotContacts();

};

module.exports = {

    getContacts

};