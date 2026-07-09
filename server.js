require("dotenv").config();

const express = require("express");
const cors = require("cors");

const routes = require("./routes");

const {

    PORT,

    FRONTEND_URL

} = require("./config/env");

const connectDatabase = require("./config/database");

const app = express();

app.use(
  cors({
    origin: [
      "https://bulk-sms-frontend-kohl.vercel.app"
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api", routes);

app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "Bulk SMS Backend Running"

    });

});

// Uncomment after MongoDB is configured
// connectDatabase();

app.listen(PORT, () => {

    console.log(`🚀 Server running on port ${PORT}`);

});