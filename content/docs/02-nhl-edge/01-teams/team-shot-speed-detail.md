---
title: "Team shot speed detail"
description: "A team's hardest shots and shot-speed bands by position."
api: "web"
method: "GET"
order: 10
endpoints:
  - label: "By season"
    path: "/v1/edge/team-shot-speed-detail/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-shot-speed-detail/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-shot-speed-detail/{team-id}/now"
    example: "/v1/edge/team-shot-speed-detail/10/now"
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

Trimmed sample from `GET /v1/edge/team-shot-speed-detail/10/20252026/2` on 2026-12-20 (full response: 11 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "hardestShots": [
    {
      "player": {
        "…": "4 keys"
      },
      "gameCenterLink": "/gamecenter/tor-vs-sjs/2026/04/02/2025021202",
      "gameDate": "2026-04-02",
      "gameType": 2,
      "isHomeTeam": false,
      "shotSpeed": {
        "…": "2 keys"
      },
      "timeInPeriod": "00:55",
      "periodDescriptor": {
        "…": "3 keys"
      },
      "homeTeam": {
        "…": "3 keys"
      },
      "awayTeam": {
        "…": "3 keys"
      }
    }
  ],
  "shotSpeedDetails": [
    {
      "position": "all",
      "topShotSpeed": {
        "…": "5 keys"
      },
      "avgShotSpeed": {
        "…": "4 keys"
      },
      "shotAttemptsOver100": {
        "…": "3 keys"
      },
      "shotAttempts90To100": {
        "…": "3 keys"
      },
      "shotAttempts80To90": {
        "…": "2 keys"
      },
      "shotAttempts70To80": {
        "…": "2 keys"
      }
    }
  ]
}
```
