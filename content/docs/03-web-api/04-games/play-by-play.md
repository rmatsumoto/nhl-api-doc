---
title: "Play-by-play"
description: "Every event in a game (shots, hits, faceoffs, goals, penalties) with coordinates and players. Also has rosters."
api: "web"
method: "GET"
order: 59
endpoints:
  - label: "Play-by-play"
    path: "/v1/gamecenter/{game-id}/play-by-play"
    example: "/v1/gamecenter/2025020204/play-by-play"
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

Trimmed sample from `GET /v1/gamecenter/2025020204/play-by-play` on 2026-12-20 (full response: 136 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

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
  "tvBroadcasts": [
    {
      "…": "5 keys"
    }
  ],
  "gameState": "OFF",
  "gameScheduleState": "OK",
  "periodDescriptor": {
    "number": 5,
    "periodType": "SO",
    "maxRegulationPeriods": 3
  },
  "awayTeam": {
    "id": 4,
    "commonName": {
      "…": "1 keys"
    },
    "abbrev": "PHI",
    "score": 5,
    "sog": 42,
    "logo": "https://assets.nhle.com/logos/nhl/svg/PHI_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/PHI_dark.svg",
    "placeName": {
      "…": "2 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    }
  },
  "homeTeam": {
    "id": 8,
    "commonName": {
      "…": "1 keys"
    },
    "abbrev": "MTL",
    "score": 4,
    "sog": 20,
    "logo": "https://assets.nhle.com/logos/nhl/svg/MTL_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/MTL_dark.svg",
    "placeName": {
      "…": "1 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    }
  },
  "shootoutInUse": true,
  "otInUse": true,
  "clock": {
    "timeRemaining": "00:00",
    "secondsRemaining": 0,
    "running": false,
    "inIntermission": false
  },
  "displayPeriod": 1,
  "maxPeriods": 5,
  "gameOutcome": {
    "lastPeriodType": "SO"
  },
  "plays": [
    {
      "…": "9 keys"
    }
  ],
  "rosterSpots": [
    {
      "…": "7 keys"
    }
  ],
  "regPeriods": 3,
  "summary": {}
}
```
