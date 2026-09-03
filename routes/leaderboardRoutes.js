const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');

// GET scores for a specific game (e.g. GET /api/leaderboard/vim-speedrun?timeframe=daily&sort=asc)
router.get('/:gameId', leaderboardController.getScores);

// POST new score for any game
router.post('/', leaderboardController.postScore);

module.exports = router;