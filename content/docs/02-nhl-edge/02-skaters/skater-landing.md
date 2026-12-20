---
title: "Skater leaders"
description: "The league leader for each headline Edge stat: hardest shot, top speed, distance, high-danger shots and zone time. Also lists which seasons have Edge data."
api: "web"
method: "GET"
order: 14
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-landing/{season}/{game-type}"
    example: "/v1/edge/skater-landing/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-landing/now"
    example: "/v1/edge/skater-landing/now"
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
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/edge/skater-landing/20252026/2` on 2026-12-20 (full response: 6 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonsWithEdgeStats": [
    {
      "id": 20212022,
      "gameTypes": [
        "… 2 items"
      ]
    }
  ],
  "leaders": {
    "hardestShot": {
      "player": {
        "…": "8 keys"
      },
      "overlay": {
        "…": "8 keys"
      },
      "shotSpeed": {
        "…": "2 keys"
      }
    },
    "maxSkatingSpeed": {
      "player": {
        "…": "8 keys"
      },
      "overlay": {
        "…": "8 keys"
      },
      "skatingSpeed": {
        "…": "2 keys"
      }
    },
    "totalDistanceSkated": {
      "player": {
        "…": "8 keys"
      },
      "distanceSkated": {
        "…": "2 keys"
      }
    },
    "distanceMaxGame": {
      "player": {
        "…": "8 keys"
      },
      "distanceSkated": {
        "…": "2 keys"
      },
      "overlay": {
        "…": "7 keys"
      }
    },
    "highDangerSOG": {
      "player": {
        "…": "8 keys"
      },
      "sog": 121,
      "shotLocationDetails": [
        "… 17 items"
      ]
    },
    "offensiveZoneTime": {
      "player": {
        "…": "8 keys"
      },
      "zoneTime": 0.49576938
    },
    "defensiveZoneTime": {
      "player": {
        "…": "8 keys"
      },
      "zoneTime": 0.32600889
    }
  }
}
```
