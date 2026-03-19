const Note = require("../models/Note");

const noteSchema = require("./validation/noteValidation");
const postNoteController = async (req, res, next) => {
  try {
    // Joi => Get Data From Front & Validation
    const { error, value } = noteSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        msg: error.details.map((err) => err.message),
      });
    }
    // Value = req.body
    const content = value.content;
    // Get Id From Token
    const userId = req.user;
    // Create New Note To Insert DB
    const newNote = await Note.create({
      content,
      user: userId,
    });
    // Response
    res.status(201).json({
      msg: "Done Created New Note",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postNoteController,
};
