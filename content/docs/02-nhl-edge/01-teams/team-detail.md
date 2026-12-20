---
title: "Team detail"
description: "A team's NHL Edge profile: league ranks and values for shot speed, skating speed, distance, zone time and shot locations."
api: "web"
method: "GET"
order: 0
endpoints:
  - label: "By season"
    path: "/v1/edge/team-detail/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-detail/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-detail/{team-id}/now"
    example: "/v1/edge/team-detail/10/now"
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

Trimmed sample from `GET /v1/edge/team-detail/10/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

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
  "shotSpeed": {
    "shotAttemptsOver90": {
      "…": "2 keys"
    },
    "topShotSpeed": {
      "…": "5 keys"
    }
  },
  "skatingSpeed": {
    "burstsOver22": {
      "…": "2 keys"
    },
    "burstsOver20": {
      "…": "3 keys"
    },
    "speedMax": {
      "…": "5 keys"
    }
  },
  "distanceSkated": {
    "total": {
      "…": "4 keys"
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
    "offensiveZonePctg": 0.3893713,
    "offensiveZoneRank": 32,
    "offensiveZoneLeagueAvg": 0.4154386,
    "offensiveZoneEvPctg": 0.3874649,
    "offensiveZoneEvRank": 32,
    "offensiveZoneEvLeagueAvg": 0.4099338,
    "neutralZonePctg": 0.1784391,
    "neutralZoneRank": 16,
    "neutralZoneLeagueAvg": 0.1691227,
    "defensiveZonePctg": 0.4321896,
    "defensiveZoneRank": 32,
    "defensiveZoneLeagueAvg": 0.4154386
  }
}
```
