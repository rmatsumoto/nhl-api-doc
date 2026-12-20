---
title: "Team skating distance detail"
description: "A team's skating distance by situation and position, for the season and the last 10 games."
api: "web"
method: "GET"
order: 4
endpoints:
  - label: "By season"
    path: "/v1/edge/team-skating-distance-detail/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-skating-distance-detail/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-skating-distance-detail/{team-id}/now"
    example: "/v1/edge/team-skating-distance-detail/10/now"
params:
  - name: "team-id"
    in: "path"
    type: "integer"
    required: true
    description: "Numeric team ID (not the abbreviation), e.g. `10` is Toronto, `22` is Edmonton. See [Core concepts](/docs/get-started/concepts#team-ids)."
    example: 10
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

Trimmed sample from `GET /v1/edge/team-skating-distance-detail/10/20252026/2` on 2026-12-20 (full response: 20 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "skatingDistanceLast10": [
    {
      "gameCenterLink": "/gamecenter/tor-vs-ott/2026/04/15/2025021304",
      "gameDate": "2026-04-15",
      "isHomeTeam": false,
      "toiAll": 17858,
      "distanceSkatedAll": {
        "…": "2 keys"
      },
      "toiEven": 15642,
      "distanceSkatedEven": {
        "…": "2 keys"
      },
      "toiPP": 1200,
      "distanceSkatedPP": {
        "…": "2 keys"
      },
      "toiPK": 1016,
      "distanceSkatedPK": {
        "…": "2 keys"
      },
      "homeTeam": {
        "…": "3 keys"
      },
      "awayTeam": {
        "…": "3 keys"
      }
    }
  ],
  "skatingDistanceDetails": [
    {
      "strengthCode": "all",
      "positionCode": "all",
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
