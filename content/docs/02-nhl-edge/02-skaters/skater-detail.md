---
title: "Skater detail"
description: "A skater's NHL Edge profile: hardest shot, top speed, distance, shots by location and zone time, each with a league percentile."
api: "web"
method: "GET"
order: 13
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-detail/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-detail/{player}/now"
    example: "/v1/edge/skater-detail/8478402/now"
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

Trimmed sample from `GET /v1/edge/skater-detail/8478402/20252026/2` on 2026-12-20 (full response: 5 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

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
      "…": "4 keys"
    }
  },
  "seasonsWithEdgeStats": [
    {
      "…": "2 keys"
    }
  ],
  "topShotSpeed": {
    "imperial": 82.05,
    "metric": 132.0467,
    "percentile": 0.3098,
    "leagueAvg": {
      "…": "2 keys"
    },
    "overlay": {
      "…": "8 keys"
    }
  },
  "skatingSpeed": {
    "speedMax": {
      "…": "5 keys"
    },
    "burstsOver20": {
      "…": "3 keys"
    }
  },
  "totalDistanceSkated": {
    "imperial": 330.2671,
    "metric": 531.4875,
    "percentile": 1.0,
    "leagueAvg": {
      "…": "2 keys"
    }
  },
  "distanceMaxGame": {
    "imperial": 4.914,
    "metric": 7.908,
    "percentile": 0.9984,
    "leagueAvg": {
      "…": "2 keys"
    },
    "overlay": {
      "…": "7 keys"
    }
  },
  "sogSummary": [
    {
      "…": "10 keys"
    }
  ],
  "sogDetails": [
    {
      "…": "3 keys"
    }
  ],
  "zoneTimeDetails": {
    "offensiveZonePctg": 0.47687929,
    "offensiveZonePercentile": 0.9788235294118,
    "offensiveZoneLeagueAvg": 0.43087924,
    "offensiveZoneEvPctg": 0.45271129,
    "offensiveZoneEvPercentile": 0.9694117647059,
    "offensiveZoneEvLeagueAvg": 0.42022407,
    "neutralZonePctg": 0.16919112,
    "neutralZonePercentile": 0.0541176470588,
    "neutralZoneLeagueAvg": 0.16794965,
    "defensiveZonePctg": 0.35392959,
    "defensiveZonePercentile": 0.9576470588235,
    "defensiveZoneLeagueAvg": 0.4011711
  }
}
```
