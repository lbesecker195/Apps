const db = require('../config/db');

class LeaderboardModel {
  static getScores(gameId, timeframe = 'alltime', sortOrder = 'ASC', limit = 10, callback) {
    let timeClause = '';

    switch (timeframe.toLowerCase()) {
      case 'daily':
        timeClause = "AND created_at >= datetime('now', 'start of day')";
        break;
      case 'weekly':
        timeClause = "AND created_at >= datetime('now', '-7 days')";
        break;
      case 'monthly':
        timeClause = "AND created_at >= datetime('now', 'start of month')";
        break;
      case 'alltime':
      default:
        timeClause = '';
        break;
    }

    const direction = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const sql = `
      SELECT player_name, score_value, metadata, created_at 
      FROM scores 
      WHERE game_id = ? ${timeClause}
      ORDER BY score_value ${direction} 
      LIMIT ?
    `;

    db.all(sql, [gameId, limit], (err, rows) => {
      if (err) return callback(err);
      
      // Parse JSON metadata safely
      const formatted = rows.map(row => ({
        ...row,
        metadata: JSON.parse(row.metadata || '{}')
      }));
      callback(null, formatted);
    });
  }

  static addScore({ gameId, playerName, scoreValue, metadata }, callback) {
    const sql = `
      INSERT INTO scores (game_id, player_name, score_value, metadata)
      VALUES (?, ?, ?, ?)
    `;

    const metaString = JSON.stringify(metadata || {});

    db.run(sql, [gameId, playerName, scoreValue, metaString], function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID });
    });
  }
}

module.exports = LeaderboardModel;