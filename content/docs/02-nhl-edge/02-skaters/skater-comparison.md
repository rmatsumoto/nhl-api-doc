---
title: "Skater comparison"
description: "A skater's full Edge data set for side-by-side comparisons: distance, speed, shot speed and location, zone time and zone starts."
api: "web"
method: "GET"
order: 15
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-comparison/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-comparison/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-comparison/{player}/now"
    example: "/v1/edge/skater-comparison/8478402/now"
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

Trimmed sample from `GET /v1/edge/skater-comparison/8478402/20252026/2` on 2026-12-20 (full response: 12 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "player": {
    "id": 8478402,
    "firstName": {
      "…": "1 keys"
    },
    "lastName": {
      "…": "1 keys"
    },
    "birthDate": "1997-01-13",
    "shootsCatches": "L",
    "sweaterNumber": 97,
    "position": "C",
    "slug": "connor-mcdavid-8478402",
    "headshot": "https://assets.nhle.com/mugs/nhl/20252026/EDM/8478402.png",
    "goals": 48,
    "assists": 90,
    "points": 138,
    "gamesPlayed": 82,
    "team": {
      "…": "5 keys"
    }
  },
  "seasonsWithEdgeStats": [
    {
      "…": "2 keys"
    }
  ],
  "shotSpeedDetails": {
    "topShotSpeed": {
      "…": "3 keys"
    },
    "avgShotSpeed": {
      "…": "2 keys"
    },
    "shotAttemptsOver100": 0,
    "shotAttempts90To100": 0,
    "shotAttempts80To90": 5,
    "shotAttempts70To80": 56
  },
  "skatingSpeedDetails": {
    "maxSkatingSpeed": {
      "…": "3 keys"
    },
    "burstsOver22": 151,
    "bursts20To22": 530,
    "bursts18To20": 922
  },
  "skatingDistanceLast10": [
    {
      "…": "7 keys"
    }
  ],
  "skatingDistanceDetails": {
    "distanceTotal": {
      "…": "2 keys"
    },
    "distancePer60": {
      "…": "2 keys"
    },
    "distanceMaxGame": {
      "…": "3 keys"
    },
    "distanceMaxPeriod": {
      "…": "3 keys"
    }
  },
  "shotLocationDetails": [
    {
      "…": "4 keys"
    }
  ],
  "shotLocationTotals": [
    {
      "…": "4 keys"
    }
  ],
  "zoneTimeDetails": {
    "offensiveZonePctg": 0.47687929,
    "offensiveZoneLeagueAvg": 0.43087924,
    "neutralZonePctg": 0.16919112,
    "neutralZoneLeagueAvg": 0.16794965,
    "defensiveZonePctg": 0.35392959,
    "defensiveZoneLeagueAvg": 0.4011711
  },
  "zoneStarts": {
    "offensiveZoneStarts": 0.4407,
    "neutralZoneStarts": 0.3183,
    "defensiveZoneStarts": 0.2476
  }
}
```
