const express = require("express");
const {
  createNotes,
  UpdateNotes,
  DeleteNotes,
  getNotes,
} = require("../controllers/notesController");
const { verificationToken } = require("../middleware/verificationToken");

const noteRouter = express.Router();

noteRouter.post("/createnote", verificationToken, createNotes);
noteRouter.put("/updatenote/:id", verificationToken, UpdateNotes);
noteRouter.delete("/deletenote/:id", verificationToken, DeleteNotes);
noteRouter.get("/getnotes", verificationToken, getNotes);

module.exports = noteRouter;
