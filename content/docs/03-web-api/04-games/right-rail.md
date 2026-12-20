---
title: "Game right rail"
description: "The sidebar content of a GameCenter page: season series, team stats, game info and links."
api: "web"
method: "GET"
order: 62
endpoints:
  - label: "Right rail"
    path: "/v1/gamecenter/{game-id}/right-rail"
    example: "/v1/gamecenter/2025020204/right-rail"
params:
  - name: "game-id"
    in: "path"
    type: "integer"
    required: true
    description: "10-digit game ID: season start year + 2-digit game type + 4-digit game number, e.g. `2025020204`."
    example: 2025020204
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/gamecenter/2025020204/right-rail` on 2026-12-20 (full response: 5 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonSeries": [
    {
      "…": "14 keys"
    }
  ],
  "seasonSeriesWins": {
    "awayTeamWins": 3,
    "homeTeamWins": 0
  },
  "gameInfo": {
    "referees": [
      "… 2 items"
    ],
    "linesmen": [
      "… 2 items"
    ],
    "awayTeam": {
      "…": "2 keys"
    },
    "homeTeam": {
      "…": "2 keys"
    }
  },
  "gameVideo": {
    "threeMinRecap": 6384534153112,
    "threeMinRecapFr": 6384534343112,
    "condensedGame": 6384533368112,
    "condensedGameFr": 6384533473112
  },
  "linescore": {
    "byPeriod": [
      "… 5 items"
    ],
    "shootout": {
      "…": "6 keys"
    },
    "totals": {
      "…": "2 keys"
    }
  },
  "shotsByPeriod": [
    {
      "…": "3 keys"
    }
  ],
  "teamGameStats": [
    {
      "…": "3 keys"
    }
  ],
  "gameReports": {
    "gameSummary": "https://www.nhl.com/scores/htmlreports/20252026/GS020204.HTM",
    "eventSummary": "https://www.nhl.com/scores/htmlreports/20252026/ES020204.HTM",
    "playByPlay": "https://www.nhl.com/scores/htmlreports/20252026/PL020204.HTM",
    "faceoffSummary": "https://www.nhl.com/scores/htmlreports/20252026/FS020204.HTM",
    "faceoffComparison": "https://www.nhl.com/scores/htmlreports/20252026/FC020204.HTM",
    "rosters": "https://www.nhl.com/scores/htmlreports/20252026/RO020204.HTM",
    "shotSummary": "https://www.nhl.com/scores/htmlreports/20252026/SS020204.HTM",
    "shootoutSummary": "https://www.nhl.com/scores/htmlreports/20252026/SO020204.HTM",
    "shiftChart": "https://www.nhl.com/stats/shiftcharts?id=2025020204",
    "toiAway": "https://www.nhl.com/scores/htmlreports/20252026/TV020204.HTM",
    "toiHome": "https://www.nhl.com/scores/htmlreports/20252026/TH020204.HTM"
  }
}
```
