import Note_Model from "../models/models.js";

// GET to get all the notes
export async function getAllNotes(req, res) {
  try {
    const notes = await Note_Model.find();
    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// POST to create a new note
export async function createNotes(req, res) {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Title and content required" });
  }

  try {
    const note = new Note_Model({ title, content });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// PUT update note by id
export async function updateNotes(req, res) {
  const { id } = req.params;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content required" });
  }

  try {
    const note = await Note_Model.findByIdAndUpdate(
      id,
      { title, content },
      { new: true }
    );
    if (!note) return res.status(404).json({ error: "Note_Model not found" });
    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// DELETE note by id
export async function deleteNotes(req, res) {
  const { id } = req.params;
  try {
    const note = await Note_Model.findByIdAndDelete(id);
    if (!note) return res.status(404).json({ error: "Note_Model not found" });
    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}
