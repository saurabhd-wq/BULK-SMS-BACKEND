const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        hubId: {
            type: Number,
            required: true,
            unique: true
        },

        portalId: {
            type: Number
        },

        accessToken: {
            type: String,
            required: true
        },

        refreshToken: {
            type: String,
            required: true
        },

        tokenExpiresAt: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "User",
    userSchema
);