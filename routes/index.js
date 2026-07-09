const express = require("express");

const authRoutes = require("./auth.routes");
const contactRoutes = require("./contact.routes");
const smsRoutes = require("./sms.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/contacts", contactRoutes);
router.use("/sms", smsRoutes);

module.exports = router;