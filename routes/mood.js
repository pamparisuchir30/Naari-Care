const express = require('express');
const db = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

// GET /api/mood – last 30 mood entries
router.get('/', (req, res) => {
  const logs = db.prepare(
    'SELECT * FROM mood_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 30'
  ).all(req.user.id);
  res.json(logs);
});

// GET /api/mood/week – last 7 days
router.get('/week', (req, res) => {
  const logs = db.prepare(
    'SELECT * FROM mood_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 7'
  ).all(req.user.id);
  res.json(logs);
});

// POST /api/mood – log a mood
router.post('/', (req, res) => {
  const { mood, emoji = '😊', notes = '', log_date } = req.body;
  if (!mood) return res.status(400).json({ error: 'mood is required' });

  const dateStr = log_date || new Date().toISOString().split('T')[0];

  // Upsert by date
  const existing = db.prepare(
    'SELECT id FROM mood_logs WHERE user_id = ? AND log_date = ?'
  ).get(req.user.id, dateStr);

  if (existing) {
    db.prepare('UPDATE mood_logs SET mood = ?, emoji = ?, notes = ? WHERE id = ?')
      .run(mood, emoji, notes, existing.id);
  } else {
    db.prepare('INSERT INTO mood_logs (user_id, log_date, mood, emoji, notes) VALUES (?, ?, ?, ?, ?)')
      .run(req.user.id, dateStr, mood, emoji, notes);
  }

  res.json({ success: true, date: dateStr, mood, emoji });
});

// DELETE /api/mood/:id
router.delete('/:id', (req, res) => {
  const log = db.prepare('SELECT id FROM mood_logs WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!log) return res.status(404).json({ error: 'Log not found' });
  db.prepare('DELETE FROM mood_logs WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
