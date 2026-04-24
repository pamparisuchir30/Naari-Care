const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes  = require('./routes/auth');
const cycleRoutes = require('./routes/cycle');
const moodRoutes  = require('./routes/mood');
const pcosRoutes  = require('./routes/pcos');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:8080', 'http://127.0.0.1:8080', 'null'],
  credentials: true
}));
app.use(express.json());

// Serve the frontend static files
app.use(express.static(path.join(__dirname, '..', 'naaricare_fixed')));

// ── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',  authRoutes);
app.use('/api/cycle', cycleRoutes);
app.use('/api/mood',  moodRoutes);
app.use('/api/pcos',  pcosRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', version: '1.0.0' }));

// ── SPA fallback – serve index.html for any non-API route ────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'naaricare_fixed', 'index.html'));
});

// ── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🌸 NaariCare backend running at http://localhost:${PORT}`);
  console.log(`   API docs: http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
