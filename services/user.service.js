const User = require("../models/user.model");

const saveUser = async (userData) => {

    return await User.findOneAndUpdate(

        {
            hubId: userData.hubId
        },

        userData,

        {
            new: true,
            upsert: true
        }

    );

};

const getUser = async (hubId) => {

    return await User.findOne({
        hubId
    });

};

module.exports = {

    saveUser,

    getUser

};