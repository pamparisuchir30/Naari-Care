const express = require('express');
const db = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

// GET /api/pcos – get all assessments for user
router.get('/', (req, res) => {
  const assessments = db.prepare(
    'SELECT * FROM pcos_assessments WHERE user_id = ? ORDER BY taken_at DESC'
  ).all(req.user.id);
  res.json(assessments.map(a => ({ ...a, answers: JSON.parse(a.answers) })));
});

// GET /api/pcos/latest
router.get('/latest', (req, res) => {
  const assessment = db.prepare(
    'SELECT * FROM pcos_assessments WHERE user_id = ? ORDER BY taken_at DESC LIMIT 1'
  ).get(req.user.id);
  if (!assessment) return res.json(null);
  res.json({ ...assessment, answers: JSON.parse(assessment.answers) });
});

// POST /api/pcos – save a new assessment
router.post('/', (req, res) => {
  const { answers = {}, risk_score = 0, risk_level = 'Low' } = req.body;

  const result = db.prepare(
    'INSERT INTO pcos_assessments (user_id, answers, risk_score, risk_level) VALUES (?, ?, ?, ?)'
  ).run(req.user.id, JSON.stringify(answers), risk_score, risk_level);

  const saved = db.prepare('SELECT * FROM pcos_assessments WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ ...saved, answers: JSON.parse(saved.answers) });
});

module.exports = router;
