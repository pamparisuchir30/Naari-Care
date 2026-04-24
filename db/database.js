const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'naaricare.db');
const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ── Schema ──────────────────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    email       TEXT    NOT NULL UNIQUE,
    password    TEXT    NOT NULL,
    age         INTEGER,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS cycle_logs (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    period_start    DATE    NOT NULL,
    cycle_length    INTEGER NOT NULL DEFAULT 28,
    period_duration INTEGER NOT NULL DEFAULT 5,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS symptom_logs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    log_date    DATE    NOT NULL DEFAULT (date('now')),
    symptoms    TEXT    NOT NULL DEFAULT '[]',
    notes       TEXT    DEFAULT '',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS mood_logs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    log_date    DATE    NOT NULL DEFAULT (date('now')),
    mood        TEXT    NOT NULL,
    emoji       TEXT    NOT NULL DEFAULT '😊',
    notes       TEXT    DEFAULT '',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS pcos_assessments (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    answers      TEXT    NOT NULL DEFAULT '{}',
    risk_score   INTEGER NOT NULL DEFAULT 0,
    risk_level   TEXT    NOT NULL DEFAULT 'Low',
    taken_at     DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;
