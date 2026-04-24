const express = require('express');
const db = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

// GET /api/cycle – get all cycle logs for current user
router.get('/', (req, res) => {
  const logs = db.prepare(
    'SELECT * FROM cycle_logs WHERE user_id = ? ORDER BY period_start DESC'
  ).all(req.user.id);
  res.json(logs);
});

// GET /api/cycle/latest – most recent log
router.get('/latest', (req, res) => {
  const log = db.prepare(
    'SELECT * FROM cycle_logs WHERE user_id = ? ORDER BY period_start DESC LIMIT 1'
  ).get(req.user.id);
  res.json(log || null);
});

// POST /api/cycle – save a cycle log
router.post('/', (req, res) => {
  const { period_start, cycle_length = 28, period_duration = 5 } = req.body;
  if (!period_start) return res.status(400).json({ error: 'period_start is required' });

  const result = db.prepare(
    'INSERT INTO cycle_logs (user_id, period_start, cycle_length, period_duration) VALUES (?, ?, ?, ?)'
  ).run(req.user.id, period_start, cycle_length, period_duration);

  const saved = db.prepare('SELECT * FROM cycle_logs WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(saved);
});

// DELETE /api/cycle/:id
router.delete('/:id', (req, res) => {
  const log = db.prepare('SELECT id FROM cycle_logs WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!log) return res.status(404).json({ error: 'Log not found' });
  db.prepare('DELETE FROM cycle_logs WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ── Symptom sub-routes ──────────────────────────────────────────────────────

// GET /api/cycle/symptoms
router.get('/symptoms', (req, res) => {
  const logs = db.prepare(
    'SELECT * FROM symptom_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 30'
  ).all(req.user.id);
  res.json(logs.map(l => ({ ...l, symptoms: JSON.parse(l.symptoms) })));
});

// POST /api/cycle/symptoms
router.post('/symptoms', (req, res) => {
  const { log_date, symptoms = [], notes = '' } = req.body;
  const dateStr = log_date || new Date().toISOString().split('T')[0];

  // Upsert by date
  const existing = db.prepare(
    'SELECT id FROM symptom_logs WHERE user_id = ? AND log_date = ?'
  ).get(req.user.id, dateStr);

  if (existing) {
    db.prepare('UPDATE symptom_logs SET symptoms = ?, notes = ? WHERE id = ?')
      .run(JSON.stringify(symptoms), notes, existing.id);
  } else {
    db.prepare('INSERT INTO symptom_logs (user_id, log_date, symptoms, notes) VALUES (?, ?, ?, ?)')
      .run(req.user.id, dateStr, JSON.stringify(symptoms), notes);
  }

  res.json({ success: true, date: dateStr, symptoms });
});

module.exports = router;
