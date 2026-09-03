const express = require('express');
const path = require('path');
const leaderboardRoutes = require('./routes/leaderboardRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Dynamic BASE_URL prefix from environment (defaults to empty string if hosted at root)
const BASE_URL = process.env.BASE_URL || '';

app.use(express.json());

// Serve static assets (HTML, JS, CSS) both at root and prefixed under BASE_URL if needed
app.use(BASE_URL, express.static(path.join(__dirname, 'public')));
// Fallback static serving at root to ensure assets load properly
app.use(express.static(path.join(__dirname, 'public')));

// Mount API Routes dynamically using BASE_URL
app.use(`${BASE_URL}/api/leaderboard`, leaderboardRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}${BASE_URL}`);
});