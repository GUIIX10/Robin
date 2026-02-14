import express from "express";
import { db } from "../db.js";
import { getAIResponse } from "../services/aiService.js";

const router = express.Router();

// Create mood (validation)
router.post("/", async (req, res) => {
  const { user_id, mood_text, category } = req.body;
  if (!user_id || !mood_text || !mood_text.trim()) return res.status(400).json({ error: "user_id and non-empty mood_text required" });
  const [result] = await db.query("INSERT INTO mood_entries (user_id, mood_text, category) VALUES (?, ?, ?)", [user_id, mood_text, category || null]);
  const aiMessage = await getAIResponse(mood_text);
  await db.query("INSERT INTO ai_responses (mood_entry_id, ai_message) VALUES (?, ?)", [result.insertId, aiMessage]);
  res.json({ message: "Mood saved", aiMessage, id: result.insertId });
});

// Read moods
router.get("/", async (req, res) => {
  const [rows] = await db.query(`
    SELECT u.full_name, m.id as mood_id, m.mood_text, m.category, a.ai_message
    FROM users u
    JOIN mood_entries m ON u.id = m.user_id
    JOIN ai_responses a ON m.id = a.mood_entry_id
  `);
  res.json(rows);
});

// Delete mood (extra credit)
router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  await db.query("DELETE FROM ai_responses WHERE mood_entry_id = ?", [id]);
  const [result] = await db.query("DELETE FROM mood_entries WHERE id = ?", [id]);
  if (result.affectedRows === 0) return res.status(404).json({ error: "Not found" });
  res.json({ message: "Deleted" });
});

export default router;
