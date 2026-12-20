---
title: "Team comparison"
description: "A team's Edge values next to the league average, including shots and shooting percentage by location."
api: "web"
method: "GET"
order: 2
endpoints:
  - label: "By season"
    path: "/v1/edge/team-comparison/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-comparison/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-comparison/{team-id}/now"
    example: "/v1/edge/team-comparison/10/now"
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

Trimmed sample from `GET /v1/edge/team-comparison/10/20252026/2` on 2026-12-20 (full response: 12 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "team": {
    "id": 10,
    "commonName": {
      "…": "1 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    },
    "abbrev": "TOR",
    "teamLogo": {
      "…": "2 keys"
    },
    "slug": "toronto-maple-leafs-10",
    "conference": "Eastern",
    "division": "Atlantic",
    "wins": 32,
    "losses": 36,
    "otLosses": 14,
    "gamesPlayed": 82,
    "points": 78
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
    "shotAttempts90To100": 34,
    "shotAttempts80To90": 365,
    "shotAttempts70To80": 922
  },
  "skatingSpeedDetails": {
    "maxSkatingSpeed": {
      "…": "3 keys"
    },
    "burstsOver22": 64,
    "bursts20To22": 1572,
    "bursts18To20": 7585
  },
  "skatingDistanceLast10": [
    {
      "…": "6 keys"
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
    "offensiveZonePctg": 0.3893713,
    "offensiveZoneLeagueAvg": 0.4154386,
    "neutralZonePctg": 0.1784391,
    "neutralZoneLeagueAvg": 0.1691227,
    "defensiveZonePctg": 0.4321896,
    "defensiveZoneLeagueAvg": 0.4154386
  },
  "shotDifferential": {
    "shotAttemptDifferential": -12.195122,
    "sogDifferential": -6.109756
  }
}
```
