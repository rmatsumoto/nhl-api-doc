---
title: "Skater distance: top 10"
description: "The 10 skaters who cover the most ice."
api: "web"
method: "GET"
order: 16
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-distance-top-10/{positions}/{strength}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/skater-distance-top-10/all/all/total/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-distance-top-10/{positions}/{strength}/{sort-by}/now"
    example: "/v1/edge/skater-distance-top-10/all/all/total/now"
params:
  - name: "positions"
    in: "path"
    type: "string"
    required: true
    description: "Which skaters to include."
    example: "all"
    enum:
      - value: "all"
        label: "Forwards and defense"
      - value: "F"
        label: "Forwards"
      - value: "D"
        label: "Defense"
  - name: "strength"
    in: "path"
    type: "string"
    required: true
    description: "Game situation."
    example: "all"
    enum:
      - value: "all"
        label: "All situations"
      - value: "es"
        label: "Even strength"
      - value: "pp"
        label: "Power play"
      - value: "pk"
        label: "Penalty kill"
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "total"
    enum:
      - value: "total"
        label: "Total distance skated"
      - value: "per-60"
        label: "Distance per 60 minutes"
      - value: "max-game"
        label: "Most distance in one game"
      - value: "max-period"
        label: "Most distance in one period"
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
  - "Filled in the `sort-by` values upstream marked TODO."
---

## Response

Trimmed sample from `GET /v1/edge/skater-distance-top-10/all/all/total/20252026/2` on 2026-12-20 (full response: 13 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Connor"
      },
      "lastName": {
        "default": "McDavid"
      },
      "slug": "connor-mcdavid-8478402",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/EDM/8478402.png",
      "position": "C",
      "sweaterNumber": 97,
      "team": {
        "commonName": {
          "…": "1 keys"
        },
        "placeNameWithPreposition": {
          "…": "2 keys"
        },
        "abbrev": "EDM",
        "teamLogo": {
          "…": "2 keys"
        },
        "slug": "edmonton-oilers-22"
      }
    },
    "distanceTotal": {
      "imperial": 330.2671,
      "metric": 531.4875
    },
    "distancePer60": {
      "imperial": 10.5136,
      "metric": 16.9192
    },
    "distanceMaxPerGame": {
      "imperial": 4.914,
      "metric": 7.908,
      "overlay": {
        "player": {
          "…": "2 keys"
        },
        "gameDate": "2026-04-13",
        "awayTeam": {
          "…": "2 keys"
        },
        "homeTeam": {
          "…": "2 keys"
        },
        "gameOutcome": {
          "…": "1 keys"
        },
        "periodDescriptor": {
          "…": "3 keys"
        },
        "gameType": 2
      }
    },
    "distanceMaxPerPeriod": {
      "imperial": 1.8516,
      "metric": 2.9797,
      "overlay": {
        "player": {
          "…": "2 keys"
        },
        "gameDate": "2026-01-24",
        "awayTeam": {
          "…": "2 keys"
        },
        "homeTeam": {
          "…": "2 keys"
        },
        "gameOutcome": {
          "…": "2 keys"
        },
        "periodDescriptor": {
          "…": "3 keys"
        },
        "gameType": 2
      }
    }
  }
]
```
