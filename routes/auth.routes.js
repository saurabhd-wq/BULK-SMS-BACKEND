const express = require("express");

const router = express.Router();

const {

    install,

    callback

} = require("../controllers/auth.controller");

router.get("/install", install);

router.get("/callback", callback);

module.exports = router;