const {

    getContacts

} = require("../services/contact.service");

const getContactsController = async (

    req,

    res

) => {

    try {

        const contacts = await getContacts();

        return res.json({

            success: true,

            data: contacts

        });

    }

    catch (error) {

        console.error(

            error.response?.data ||

            error.message

        );

        return res.status(500).json({

            success: false,

            message:

                error.response?.data?.message ||

                error.message

        });

    }

};

module.exports = {

    getContacts: getContactsController

};