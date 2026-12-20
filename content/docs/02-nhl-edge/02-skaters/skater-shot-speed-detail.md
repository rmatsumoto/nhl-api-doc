---
title: "Skater shot speed detail"
description: "A skater's 10 hardest shots, top and average shot speed, and shot counts by speed band."
api: "web"
method: "GET"
order: 23
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-shot-speed-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-shot-speed-detail/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-shot-speed-detail/{player}/now"
    example: "/v1/edge/skater-shot-speed-detail/8478402/now"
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

Trimmed sample from `GET /v1/edge/skater-shot-speed-detail/8478402/20252026/2` on 2026-12-20 (full response: 9 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "hardestShots": [
    {
      "gameCenterLink": "/gamecenter/edm-vs-cbj/2025/11/13/2025020274",
      "gameDate": "2025-11-13",
      "gameType": 2,
      "playerOnHomeTeam": false,
      "shotSpeed": {
        "…": "2 keys"
      },
      "timeInPeriod": "00:39",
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
  "shotSpeedDetails": {
    "topShotSpeed": {
      "imperial": 82.05,
      "metric": 132.0467,
      "percentile": 0.3098,
      "leagueAvg": {
        "…": "2 keys"
      },
      "overlay": {
        "…": "8 keys"
      }
    },
    "avgShotSpeed": {
      "imperial": 48.3919,
      "metric": 77.8792,
      "percentile": 0.2574,
      "leagueAvg": {
        "…": "2 keys"
      }
    },
    "shotAttemptsOver100": {
      "value": 0,
      "percentile": 0.0,
      "leagueAvg": 0.0049
    },
    "shotAttempts90To100": {
      "value": 0,
      "percentile": 0.0,
      "leagueAvg": 0.6399
    },
    "shotAttempts80To90": {
      "value": 5,
      "percentile": 0.5311,
      "leagueAvg": 10.0082
    },
    "shotAttempts70To80": {
      "value": 56,
      "percentile": 0.8475,
      "leagueAvg": 28.3699
    }
  }
}
```
