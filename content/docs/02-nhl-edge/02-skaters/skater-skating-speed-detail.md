---
title: "Skater skating speed detail"
description: "A skater's 10 fastest bursts, max speed, and burst counts over 22, 20–22 and 18–20 mph."
api: "web"
method: "GET"
order: 19
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-skating-speed-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-skating-speed-detail/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-skating-speed-detail/{player}/now"
    example: "/v1/edge/skater-skating-speed-detail/8478402/now"
params:
  - name: "player"
    in: "path"
    type: "integer"
    required: true
    description: "NHL player ID (e.g. 8478402 is Connor McDavid). Find IDs in roster, search or leaders responses."
    example: 8478402
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
  - name: "game-type"
    in: "path"
    type: "integer"
    required: true
    description: "Game type. NHL Edge only has regular season and playoffs."
    example: 2
    enum:
      - value: "2"
        label: "Regular season"
      - value: "3"
        label: "Playoffs"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/edge/skater-skating-speed-detail/8478402/20252026/2` on 2026-12-20 (full response: 9 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "topSkatingSpeeds": [
    {
      "gameCenterLink": "/gamecenter/cgy-vs-edm/2025/10/08/2025020006",
      "gameDate": "2025-10-08",
      "gameType": 2,
      "playerOnHomeTeam": true,
      "skatingSpeed": {
        "…": "2 keys"
      },
      "timeInPeriod": "08:04",
      "periodDescriptor": {
        "…": "3 keys"
      },
      "homeTeam": {
        "…": "5 keys"
      },
      "awayTeam": {
        "…": "5 keys"
      }
    }
  ],
  "skatingSpeedDetails": {
    "maxSkatingSpeed": {
      "imperial": 24.6119,
      "metric": 39.6089,
      "percentile": 0.9967,
      "leagueAvg": {
        "…": "2 keys"
      },
      "overlay": {
        "…": "8 keys"
      }
    },
    "burstsOver22": {
      "value": 151,
      "percentile": 1.0,
      "leagueAvg": 3.8472
    },
    "bursts20To22": {
      "value": 530,
      "percentile": 1.0,
      "leagueAvg": 71.3528
    },
    "bursts18To20": {
      "value": 922,
      "percentile": 0.9967,
      "leagueAvg": 313.7463
    }
  }
}
```
