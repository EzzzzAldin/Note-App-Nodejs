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

// Routes
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api", authRoutes);
app.use("/api", noteRoutes);
app.use("/api", userRoutes);

dbConnection();

const errorMiddleware = require("./Middleware/errorMiddleware");

app.use(errorMiddleware);
// Run Server
app.listen(port, () => {
  console.log(`Server Is Running At Port ${port}`);
});
