// Call Mongoose
const mongoose = require("mongoose");
// Create Schema
const noteSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);
// Create Model
const Note = mongoose.model("Note", noteSchema);
// exports module
module.exports = Note;
