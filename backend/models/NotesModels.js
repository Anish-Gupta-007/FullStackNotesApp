const mongoose = require("mongoose");

const notesSchema = mongoose.Schema(
  {
    title: {
      type: String,
      requird: true,
    },
    userID: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NotesSchema", notesSchema);
