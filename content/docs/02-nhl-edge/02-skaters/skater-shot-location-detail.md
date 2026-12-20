---
title: "Skater shot location detail"
description: "A skater's shots on goal, goals and shooting percentage for every area of the ice, with percentiles."
api: "web"
method: "GET"
order: 25
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-shot-location-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-shot-location-detail/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-shot-location-detail/{player}/now"
    example: "/v1/edge/skater-shot-location-detail/8478402/now"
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

Trimmed sample from `GET /v1/edge/skater-shot-location-detail/8478402/20252026/2` on 2026-12-20 (full response: 3 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "shotLocationDetails": [
    {
      "area": "Behind the Net",
      "sog": 11,
      "goals": 0,
      "shootingPctg": 0.0,
      "sogPercentile": 1.0,
      "goalsPercentile": 0.0,
      "shootingPctgPercentile": 0.0
    }
  ],
  "shotLocationTotals": [
    {
      "locationCode": "all",
      "sog": 306,
      "goals": 48,
      "shootingPctg": 0.1569,
      "sogPercentile": 0.9984,
      "goalsPercentile": 0.9967,
      "shootingPctgPercentile": 0.7348,
      "sogLeagueAvg": 85.9138,
      "goalsLeagueAvg": 11.1545,
      "shootingPctgLeagueAvg": 0.1298
    }
  ]
}
```
