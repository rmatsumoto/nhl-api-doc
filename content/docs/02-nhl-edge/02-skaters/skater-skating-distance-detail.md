---
title: "Skater skating distance detail"
description: "A skater's distance by situation, per game and per period, for the season and the last 10 games."
api: "web"
method: "GET"
order: 17
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-skating-distance-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-skating-distance-detail/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-skating-distance-detail/{player}/now"
    example: "/v1/edge/skater-skating-distance-detail/8478402/now"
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
upstreamChanges:
  - "Upstream's description was copied from shot location; rewritten."
---

## Response

Trimmed sample from `GET /v1/edge/skater-skating-distance-detail/8478402/20252026/2` on 2026-12-20 (full response: 14 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "skatingDistanceLast10": [
    {
      "gameCenterLink": "/gamecenter/van-vs-edm/2026/04/16/2025021311",
      "gameDate": "2026-04-16",
      "playerOnHomeTeam": true,
      "distanceSkatedAll": {
        "…": "2 keys"
      },
      "toiAll": 1096,
      "distanceSkatedEven": {
        "…": "2 keys"
      },
      "toiEven": 935,
      "distanceSkatedPP": {
        "…": "2 keys"
      },
      "toiPP": 116,
      "distanceSkatedPK": {
        "…": "2 keys"
      },
      "toiPK": 45,
      "homeTeam": {
        "…": "5 keys"
      },
      "awayTeam": {
        "…": "5 keys"
      }
    }
  ],
  "skatingDistanceDetails": [
    {
      "strengthCode": "all",
      "distanceTotal": {
        "…": "4 keys"
      },
      "distancePer60": {
        "…": "4 keys"
      },
      "distanceMaxGame": {
        "…": "5 keys"
      },
      "distanceMaxPeriod": {
        "…": "5 keys"
      }
    }
  ]
}
```
