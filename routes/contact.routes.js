const express = require("express");

const router = express.Router();

const {

    getContacts

} = require("../controllers/contact.controller");

router.get("/", getContacts);

module.exports = router;