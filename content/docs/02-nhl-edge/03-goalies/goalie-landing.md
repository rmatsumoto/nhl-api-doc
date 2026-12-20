---
title: "Goalie leaders"
description: "The league leader for each headline goalie Edge stat: high-danger save percentage, saves and goals against, 5v5 save percentage, games above .900."
api: "web"
method: "GET"
order: 28
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-landing/{season}/{game-type}"
    example: "/v1/edge/goalie-landing/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-landing/now"
    example: "/v1/edge/goalie-landing/now"
params:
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

Trimmed sample from `GET /v1/edge/goalie-landing/20252026/2` on 2026-12-20 (full response: 5 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonsWithEdgeStats": [
    {
      "id": 20212022,
      "gameTypes": [
        "… 2 items"
      ]
    }
  ],
  "minimumGamesPlayed": 25,
  "leaders": {
    "highDangerSavePctg": {
      "player": {
        "…": "8 keys"
      },
      "savePctg": 0.864245,
      "shotLocationDetails": [
        "… 17 items"
      ]
    },
    "highDangerSaves": {
      "player": {
        "…": "8 keys"
      },
      "saves": 452,
      "shotLocationDetails": [
        "… 17 items"
      ]
    },
    "highDangerGoalsAgainst": {
      "player": {
        "…": "8 keys"
      },
      "goalsAgainst": 32
    },
    "savePctg5v5": {
      "player": {
        "…": "8 keys"
      },
      "savePctg": 0.9274
    },
    "gamesAbove900": {
      "player": {
        "…": "8 keys"
      },
      "games": 38
    }
  }
}
```
