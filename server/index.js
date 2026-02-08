const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const route = require("./routes/userRoutes.js");
const bodyParser = require("body-parser");
const cors = require("cors")
dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

const PORT = process.env.PORT || 7000;
const MONGODB_URL = process.env.MONGODB_URL;

console.log("Mongo URL:", MONGODB_URL); // debug

app.use("/api/v1/", route);

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("DB Connected Successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("DB connection error:", error);
  });
