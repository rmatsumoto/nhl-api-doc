---
title: "Game story"
description: "The narrative recap data for a game (used for game stories on NHL.com)."
api: "web"
method: "GET"
order: 63
endpoints:
  - label: "Game story"
    path: "/v1/wsc/game-story/{game-id}"
    example: "/v1/wsc/game-story/2025020204"
params:
  - name: "game-id"
    in: "path"
    type: "integer"
    required: true
    description: "10-digit game ID: season start year + 2-digit game type + 4-digit game number, e.g. `2025020204`."
    example: 2025020204
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/wsc/game-story/2025020204` on 2026-12-20 (full response: 14 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "id": 2025020204,
  "season": 20252026,
  "gameType": 2,
  "limitedScoring": false,
  "gameDate": "2025-11-04",
  "venue": {
    "default": "Centre Bell"
  },
  "venueLocation": {
    "default": "Montreal",
    "fr": "Montréal"
  },
  "startTimeUTC": "2025-11-05T00:00:00Z",
  "easternUTCOffset": "-05:00",
  "venueUTCOffset": "-05:00",
  "venueTimezone": "America/Montreal",
  "tvBroadcasts": [
    {
      "…": "5 keys"
    }
  ],
  "gameState": "OFF",
  "gameScheduleState": "OK",
  "awayTeam": {
    "id": 4,
    "name": {
      "…": "1 keys"
    },
    "abbrev": "PHI",
    "placeName": {
      "…": "2 keys"
    },
    "score": 5,
    "sog": 42,
    "logo": "https://assets.nhle.com/logos/nhl/svg/PHI_light.svg"
  },
  "homeTeam": {
    "id": 8,
    "name": {
      "…": "1 keys"
    },
    "abbrev": "MTL",
    "placeName": {
      "…": "1 keys"
    },
    "score": 4,
    "sog": 20,
    "logo": "https://assets.nhle.com/logos/nhl/svg/MTL_light.svg"
  },
  "shootoutInUse": true,
  "maxPeriods": 5,
  "regPeriods": 3,
  "otInUse": true,
  "tiesInUse": false,
  "summary": {
    "scoring": [
      "… 5 items"
    ],
    "shootout": [
      "… 5 items"
    ],
    "threeStars": [
      "… 3 items"
    ],
    "teamGameStats": [
      "… 9 items"
    ]
  },
  "periodDescriptor": {
    "number": 5,
    "periodType": "SO",
    "maxRegulationPeriods": 3
  },
  "clock": {
    "timeRemaining": "00:00",
    "secondsRemaining": 0,
    "running": false,
    "inIntermission": false
  }
}
```
