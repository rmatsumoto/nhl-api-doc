---
title: "Goalie comparison"
description: "A goalie's full Edge data set for comparisons: shot location, 5v5 and overall save percentage over the last 10 games and the season."
api: "web"
method: "GET"
order: 29
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-comparison/{player}/{season}/{game-type}"
    example: "/v1/edge/goalie-comparison/8476945/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-comparison/{player}/now"
    example: "/v1/edge/goalie-comparison/8476945/now"
params:
  - name: "player"
    in: "path"
    type: "integer"
    required: true
    description: "NHL player ID of a goalie (e.g. 8476945 is Connor Hellebuyck)."
    example: 8476945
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

Trimmed sample from `GET /v1/edge/goalie-comparison/8476945/20252026/2` on 2026-12-20 (full response: 16 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "player": {
    "id": 8476945,
    "firstName": {
      "…": "1 keys"
    },
    "lastName": {
      "…": "1 keys"
    },
    "birthDate": "1993-05-19",
    "shootsCatches": "L",
    "sweaterNumber": 37,
    "slug": "connor-hellebuyck-8476945",
    "headshot": "https://assets.nhle.com/mugs/nhl/20252026/WPG/8476945.png",
    "wins": 23,
    "losses": 23,
    "overtimeLosses": 11,
    "goalsAgainstAvg": 2.857605,
    "savePctg": 0.895281,
    "gamesPlayed": 57,
    "team": {
      "…": "4 keys"
    }
  },
  "seasonsWithEdgeStats": [
    {
      "…": "2 keys"
    }
  ],
  "shotLocationSummary": [
    {
      "…": "5 keys"
    }
  ],
  "shotLocationDetails": [
    {
      "…": "5 keys"
    }
  ],
  "savePctg5v5Last10": [
    {
      "…": "6 keys"
    }
  ],
  "savePctg5v5Details": {
    "savePctg": 0.9074,
    "savePctgClose": 0.9119,
    "shots": 1231,
    "shotsPer60": 26.4818
  },
  "savePctgLast10": [
    {
      "…": "6 keys"
    }
  ],
  "savePctgDetails": {
    "gamesAbove900": 28,
    "pctgGamesAbove900": 0.4912,
    "pointPctg": 0.5,
    "goalsAgainstAvg": 2.8576,
    "savePctg": 0.895281
  }
}
```
