---
title: "Team leaders"
description: "The league-leading team for each headline Edge stat: 90+ mph shot attempts, 22+ mph bursts, distance per 60, high-danger shots on goal and zone time."
api: "web"
method: "GET"
order: 1
endpoints:
  - label: "By season"
    path: "/v1/edge/team-landing/{season}/{game-type}"
    example: "/v1/edge/team-landing/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-landing/now"
    example: "/v1/edge/team-landing/now"
params:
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
upstreamChanges:
  - "Upstream lists this path as `/v1/edge/team-detail/{season}/{game-type}`; the working path is `/v1/edge/team-landing/...`."
---

## Response

Trimmed sample from `GET /v1/edge/team-landing/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonsWithEdgeStats": [
    {
      "id": 20262027,
      "gameTypes": [
        "… 1 items"
      ]
    }
  ],
  "leaders": {
    "shotAttemptsOver90": {
      "team": {
        "…": "9 keys"
      },
      "attempts": 131
    },
    "burstsOver22": {
      "team": {
        "…": "9 keys"
      },
      "bursts": 258
    },
    "distancePer60": {
      "team": {
        "…": "9 keys"
      },
      "distanceSkated": {
        "…": "2 keys"
      }
    },
    "highDangerSOG": {
      "team": {
        "…": "9 keys"
      },
      "sog": 740,
      "shotLocationDetails": [
        "… 17 items"
      ]
    },
    "offensiveZoneTime": {
      "team": {
        "…": "9 keys"
      },
      "zoneTime": 0.4554579
    },
    "neutralZoneTime": {
      "team": {
        "…": "9 keys"
      },
      "zoneTime": 0.1841584
    },
    "defensiveZoneTime": {
      "team": {
        "…": "9 keys"
      },
      "zoneTime": 0.3609277
    }
  }
}
```
