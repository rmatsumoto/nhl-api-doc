---
title: "Game landing"
description: "A game summary: scoring by period, three stars, penalties, game info."
api: "web"
method: "GET"
order: 60
endpoints:
  - label: "Landing"
    path: "/v1/gamecenter/{game-id}/landing"
    example: "/v1/gamecenter/2025020204/landing"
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

Trimmed sample from `GET /v1/gamecenter/2025020204/landing` on 2026-12-20 (full response: 19 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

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
  "periodDescriptor": {
    "number": 5,
    "periodType": "SO",
    "maxRegulationPeriods": 3
  },
  "tvBroadcasts": [
    {
      "…": "5 keys"
    }
  ],
  "gameState": "OFF",
  "gameScheduleState": "OK",
  "awayTeam": {
    "id": 4,
    "commonName": {
      "…": "1 keys"
    },
    "abbrev": "PHI",
    "placeName": {
      "…": "2 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    },
    "score": 5,
    "sog": 42,
    "logo": "https://assets.nhle.com/logos/nhl/svg/PHI_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/PHI_dark.svg"
  },
  "homeTeam": {
    "id": 8,
    "commonName": {
      "…": "1 keys"
    },
    "abbrev": "MTL",
    "placeName": {
      "…": "1 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    },
    "score": 4,
    "sog": 20,
    "logo": "https://assets.nhle.com/logos/nhl/svg/MTL_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/MTL_dark.svg"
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
    "shootout": {
      "…": "4 keys"
    },
    "threeStars": [
      "… 3 items"
    ],
    "penalties": [
      "… 4 items"
    ]
  },
  "clock": {
    "timeRemaining": "00:00",
    "secondsRemaining": 0,
    "running": false,
    "inIntermission": false
  }
}
```
