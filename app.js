// Dot Env
require("dotenv").config();
// Express
const express = require("express");
const app = express();
// Middleware Json
app.use(express.json());
// Port
const port = process.env.PORT || 5000;
// DB Connection
const mongoose = require("mongoose");
async function dbConnection() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected!");
  } catch (error) {
    console.log(error);
  }
}

const authRoutes = require("./routes/authRoutes");

app.use("/api", authRoutes);

dbConnection();
// Run Server
app.listen(port, () => {
  console.log(`Server Is Running At Port ${port}`);
});
