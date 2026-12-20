---
title: "Player game log"
description: "One row per game for a player in a season and game type."
api: "web"
method: "GET"
order: 38
endpoints:
  - label: "By season"
    path: "/v1/player/{player}/game-log/{season}/{game-type}"
    example: "/v1/player/8478402/game-log/20252026/2"
  - label: "Current"
    path: "/v1/player/{player}/game-log/now"
    example: "/v1/player/8478402/game-log/now"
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
    description: "Game type."
    example: 2
    enum:
      - value: "1"
        label: "Preseason"
      - value: "2"
        label: "Regular season"
      - value: "3"
        label: "Playoffs"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged upstream's separate \"game log\" and \"game log as of now\" entries into one page with two forms."
---

## Response

Trimmed sample from `GET /v1/player/8478402/game-log/20252026/2` on 2026-12-20 (full response: 32 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonId": 20252026,
  "gameTypeId": 2,
  "playerStatsSeasons": [
    {
      "season": 20262027,
      "gameTypes": [
        2
      ]
    }
  ],
  "gameLog": [
    {
      "gameId": 2025021311,
      "teamAbbrev": "EDM",
      "homeRoadFlag": "H",
      "gameDate": "2026-04-16",
      "goals": 0,
      "assists": 4,
      "commonName": {
        "default": "Oilers"
      },
      "opponentCommonName": {
        "default": "Canucks"
      },
      "points": 4,
      "plusMinus": 2,
      "powerPlayGoals": 0,
      "powerPlayPoints": 2,
      "gameWinningGoals": 0,
      "otGoals": 0,
      "shots": 3,
      "shifts": 22,
      "shorthandedGoals": 0,
      "shorthandedPoints": 0,
      "pim": 2,
      "toi": "18:16",
      "opponentAbbrev": "VAN"
    }
  ]
}
```
