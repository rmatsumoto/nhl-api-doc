---
title: "Goalie shot location detail"
description: "A goalie's saves, goals against and save percentage for every area of the ice."
api: "web"
method: "GET"
order: 33
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-shot-location-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/goalie-shot-location-detail/8476945/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-shot-location-detail/{player}/now"
    example: "/v1/edge/goalie-shot-location-detail/8476945/now"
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

Trimmed sample from `GET /v1/edge/goalie-shot-location-detail/8476945/20252026/2` on 2026-12-20 (full response: 5 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "shotLocationDetails": [
    {
      "area": "Behind the Net",
      "shotsAgainst": 17,
      "saves": 16,
      "goalsAgainst": 1,
      "savePctg": 0.941176,
      "shotsAgainstPercentile": 0.9898,
      "savesPercentile": 0.9898,
      "goalsAgainstPercentile": 0.9082,
      "savePctgPercentile": 0.4576
    }
  ],
  "shotLocationTotals": [
    {
      "locationCode": "all",
      "shotsAgainst": 1547,
      "goalsAgainst": 162,
      "saves": 1385,
      "savePctg": 0.895281,
      "shotsAgainstPercentile": 0.8983,
      "goalsAgainstPercentile": 0.0678,
      "savesPercentile": 0.8644,
      "savePctgPercentile": 0.4915,
      "shotsAgainstLeagueAvg": 740.102,
      "goalsAgainstLeagueAvg": 77.0816,
      "savesLeagueAvg": 663.0204,
      "savePctgLeagueAvg": 0.89585
    }
  ]
}
```
