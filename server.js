const express = require('express');
const path = require('path');
const leaderboardRoutes = require('./routes/leaderboardRoutes');

const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Dynamic BASE_URL prefix from environment (defaults to empty string if hosted at root)
const BASE_URL = process.env.BASE_URL || '';

app.use(express.json());

// Serve static assets (HTML, JS, CSS) both at root and prefixed under BASE_URL if needed
app.use(BASE_URL, express.static(path.join(__dirname, 'public')));
// Fallback static serving at root to ensure assets load properly
app.use(express.static(path.join(__dirname, 'public')));

// Remove BASE_URL from the API mount if Nginx strips it, or keep it standard:
app.use('/api/leaderboard', leaderboardRoutes);

// Serve Cloud-Bill-Billionaire with dynamic BASE_URL injection
app.get(`${BASE_URL}/Cloud-Bill-Billionaire.html`, (req, res) => {
  const filePath = path.join(__dirname, 'public', 'Cloud-Bill-Billionaire.html');
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) return res.status(404).send('Application not found');
    
    // Inject the actual process.env.BASE_URL into the global window object
    const injectedHtml = html.replace(
      'window.BASE_URL = window.BASE_URL || \'\';',
      `window.BASE_URL = '${BASE_URL}';`
    );
    res.send(injectedHtml);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}${BASE_URL}`);
});