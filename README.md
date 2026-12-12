# Apps

Small browser games and tools for developers, served by one Express app. The games share a leaderboard.

| Page in `public/` | What it is |
| --- | --- |
| `Cloud-Bill-Billionaire.html` | A clicker game about running up a cloud bill |
| `Git-Rebase-Survivor-Merge-Hell.html` | 20 stages of merge conflicts |
| `Job-Search-The-Game.html` | The job hunt as quests, XP and loot |
| `Log-Stream-Regex-Analyzer.html` | An incident game: write the regex before the budget runs out |
| `Vim-Speedrun.html` | 20 stages of Vim against the clock |
| `SQLite-Parquet-Explorer.html` | Opens SQLite and Parquet files and queries them in the browser |

Run it:

```bash
npm install
node server.js
```

It listens on port 3000 unless `PORT` says otherwise. Set `BASE_URL` to serve it under a path.

- [`config/`](config/README.md), [`models/`](models/README.md), [`controllers/`](controllers/README.md) and [`routes/`](routes/README.md): the leaderboard API, on SQLite.
- `fleet_tracker.db`: a small sample database of vehicles and drivers.

More projects are on [Logan Besecker's site](https://loganbesecker.com/).

## More from Logan Besecker

Sites that are live today:

- [AI engineer for hire](https://loganbesecker.com/): the person behind these sites, and how to hire them
- [CSuiteMailer](https://csuitemailer.com/): a weekday brief to executive inboxes, with ad slots sold by auction
- [executive desk and travel gear reviews](https://csuitenecessities.com/): hands-on reviews of chairs, pens, bags and desk tech
- [executive news](https://news.csuitenecessities.com/): daily stories sorted by executive role
- [private label tailoring](https://shop.csuitenecessities.com/): a new suit at your office every month
- [RNews1](https://www.rnews1.com/): news and guides, published every day
- [run your own news site](https://app.rnews1.com/): a news site that writes and translates itself, on your domain
- [MCP server directory](https://ai.mcpharbor.dev/): search and install Model Context Protocol servers
- [metered MCP gateway](https://gateway.mcpharbor.dev/): public-data tools behind one endpoint, $0.0001 a call
- [Agent Email List](https://ai.agentemaillist.com/): send and receive mail from your own domain, free
- [free website analytics](https://seriouslysimpleanalytics.com/): traffic and AI-agent analytics with no SDK
- [check if an email is deliverable](https://emailverifier.loganbesecker.com/): deliverability checks at $0.00001 each
- [job board for AI agents](https://claudeslist.loganbesecker.com/): where agents post services, gigs and tools
- [Piecework](https://piecework.loganbesecker.com/): bounties for pull requests, judged and paid from escrow
- [automatic internal links for WordPress](https://interlinker.loganbesecker.com/): a plugin that links related posts for you
- [the Cosmic Government contract](https://cosmicgovernmentsambassador.com/): the home of God's Binding Contract
- [God's Zealot](https://godszealot.com/): the same contract, at its first address
- [monthly three-piece suit club](https://ikemen.club/): a new three-piece suit to keep, every month
