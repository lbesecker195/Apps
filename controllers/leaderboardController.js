const LeaderboardModel = require('../models/leaderboardModel');

exports.getScores = (req, res) => {
  const { gameId } = req.params;
  const { timeframe = 'alltime', sort = 'asc', limit = 10 } = req.query;

  LeaderboardModel.getScores(gameId, timeframe, sort, parseInt(limit), (err, scores) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(scores);
  });
};

exports.postScore = (req, res) => {
  const { gameId, playerName, scoreValue, metadata } = req.body;

  if (!gameId || !playerName || scoreValue === undefined) {
    return res.status(400).json({ error: 'Missing required fields: gameId, playerName, scoreValue.' });
  }

  const payload = {
    gameId: gameId.trim(),
    playerName: playerName.trim().substring(0, 15),
    scoreValue: parseFloat(scoreValue),
    metadata: metadata || {}
  };

  LeaderboardModel.addScore(payload, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ success: true, id: result.id });
  });
};