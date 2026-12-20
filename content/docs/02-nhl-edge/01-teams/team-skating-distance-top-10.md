---
title: "Team skating distance: top 10"
description: "The 10 teams that skate the most, filtered by position and game situation."
api: "web"
method: "GET"
order: 3
endpoints:
  - label: "By season"
    path: "/v1/edge/team-skating-distance-top-10/{positions}/{strength}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/team-skating-distance-top-10/all/all/total/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-skating-distance-top-10/{positions}/{strength}/{sort-by}/now"
    example: "/v1/edge/team-skating-distance-top-10/all/all/total/now"
params:
  - name: "positions"
    in: "path"
    type: "string"
    required: true
    description: "Which skaters to count."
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
  - "Filled in the `sort-by` values upstream marked TODO (`per-60`, `max-game`, `max-period`)."
  - "Fixed a missing `/` between `{season}` and `{game-type}` in the upstream path."
---

## Response

Trimmed sample from `GET /v1/edge/team-skating-distance-top-10/all/all/total/20252026/2` on 2026-12-20 (full response: 10 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "team": {
      "commonName": {
        "default": "Avalanche"
      },
      "placeNameWithPreposition": {
        "default": "Colorado"
      },
      "abbrev": "COL",
      "teamLogo": {
        "light": "https://assets.nhle.com/logos/nhl/svg/COL_light.svg",
        "dark": "https://assets.nhle.com/logos/nhl/svg/COL_dark.svg"
      },
      "slug": "colorado-avalanche-21"
    },
    "distanceTotal": {
      "imperial": 3821.1555,
      "metric": 6149.2536
    },
    "distancePer60": {
      "imperial": 9.3988,
      "metric": 15.1252
    },
    "distanceMaxPerGame": {
      "imperial": 51.1243,
      "metric": 82.2726,
      "overlay": {
        "gameDate": "2026-01-21",
        "awayTeam": {
          "abbrev": "ANA",
          "score": 2
        },
        "homeTeam": {
          "abbrev": "COL",
          "score": 1
        },
        "gameOutcome": {
          "lastPeriodType": "SO"
        },
        "periodDescriptor": {
          "maxRegulationPeriods": 3,
          "number": 1,
          "periodType": "REG"
        },
        "gameType": 2
      }
    },
    "distanceMaxPerPeriod": {
      "imperial": 16.9063,
      "metric": 27.2068,
      "overlay": {
        "gameDate": "2025-12-29",
        "awayTeam": {
          "abbrev": "LAK",
          "score": 2
        },
        "homeTeam": {
          "abbrev": "COL",
          "score": 5
        },
        "gameOutcome": {
          "lastPeriodType": "REG"
        },
        "periodDescriptor": {
          "maxRegulationPeriods": 3,
          "number": 1,
          "periodType": "REG"
        },
        "gameType": 2
      }
    }
  }
]
```
