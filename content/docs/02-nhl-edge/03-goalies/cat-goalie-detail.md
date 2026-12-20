---
title: "Goalie detail (CAT)"
description: "An alternate goalie detail feed under `/v1/cat/`, used by NHL club apps."
api: "web"
method: "GET"
order: 36
endpoints:
  - label: "By season"
    path: "/v1/cat/edge/goalie-detail/{player}/{season}/{game-type}"
    example: "/v1/cat/edge/goalie-detail/8476945/20252026/2"
  - label: "Current season"
    path: "/v1/cat/edge/goalie-detail/{player}/now"
    example: "/v1/cat/edge/goalie-detail/8476945/now"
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
upstreamChanges:
  - "Upstream's example pointed at the skater feed; fixed."
---

## Response

Trimmed sample from `GET /v1/cat/edge/goalie-detail/8476945/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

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
  "stats": {
    "goalsAgainstAvg": {
      "…": "3 keys"
    },
    "gamesAbove900": {
      "…": "3 keys"
    },
    "goalDifferentialPer60": {
      "…": "3 keys"
    },
    "goalSupportAvg": {
      "…": "3 keys"
    },
    "pointPctg": {
      "…": "3 keys"
    }
  },
  "shotLocationSummary": [
    {
      "…": "10 keys"
    }
  ],
  "shotLocationDetails": [
    {
      "…": "5 keys"
    }
  ]
}
```
