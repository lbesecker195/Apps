const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '../leaderboard.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database connection error:', err.message);
  else console.log('Connected to multi-game SQLite database.');
});

// Generic schema supporting multiple games and JSON metadata
db.run(`
  CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id TEXT NOT NULL,
    player_name TEXT NOT NULL,
    score_value REAL NOT NULL,
    metadata TEXT DEFAULT '{}',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Index for query speed on timeframes and games
db.run(`
  CREATE INDEX IF NOT EXISTS idx_game_timeframe 
  ON scores (game_id, created_at, score_value)
`);

module.exports = db;