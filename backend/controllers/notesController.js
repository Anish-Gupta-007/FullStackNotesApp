const NotesModels = require("../models/NotesModels");

exports.createNotes = async (req, res) => {
  try {
    const userID = req.userID;
    const { title } = req.body;
    if (!title) {
      return res
        .status(303)
        .json({ success: false, message: "title are requied" });
    }
    const newNotes = new NotesModels({
      title,
      userID,
    });
    await newNotes.save();
    res.status(200).json({
      success: true,
      message: "notes are creaeted succesfully",
      Notes: newNotes,
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};

exports.UpdateNotes = async (req, res) => {
  try {
    const userID = req.userID;
    const noteId = req.params.id;
    const { title } = req.body;

    const findNotesId = await NotesModels.findById({ _id: noteId });
    console.log("findnotes:", findNotesId);
    if (!findNotesId) {
      return res
        .status(404)
        .json({ success: false, message: "notes not found" });
    }
    const noteUserId = findNotesId.userID;
    if (userID.toString() !== noteUserId) {
      return res
        .status(404)
        .json({ success: false, message: "unaoutharized user" });
    }
    const updatedNotes = await NotesModels.findByIdAndUpdate(
      { _id: noteId },
      { title },
      { new: true }
    );
    res
      .status(200)
      .json({ success: true, message: "notes updated", updatedNotes });
    console.log("noteId:", noteId);
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};

exports.DeleteNotes = async (req, res) => {
  try {
    const userID = req.userID;
    const noteId = req.params.id;

    const findNotesId = await NotesModels.findById({ _id: noteId });
    console.log("findnotes:", findNotesId);
    if (!findNotesId) {
      return res
        .status(404)
        .json({ success: false, message: "notes not found" });
    }
    const noteUserId = findNotesId.userID;
    if (userID.toString() !== noteUserId) {
      return res
        .status(404)
        .json({ success: false, message: "unaoutharized user" });
    }
    const deletedNotes = await NotesModels.findByIdAndDelete(noteId);
    res
      .status(202)
      .json({ success: true, message: "notes deleted", deletedNotes });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "inetrnal server error" });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const userID = req.userID;
    const notes = await NotesModels.find({ userID });
    if (!notes) {
      return res.status(404).json({ success: false, message: "no data found" });
    }
    res.status(200).json({ success: true, notes });
  } catch (err) {
    console.log(err);
  }
};
