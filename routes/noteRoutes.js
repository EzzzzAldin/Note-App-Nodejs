const express = require("express");

const router = express.Router();

const {postNoteController} = require('../controllers/noteController');
const authMiddleware = require("../Middleware/authMiddleware");

router.post("/note", authMiddleware,postNoteController);

module.exports = router;