---
title: "Skater speed: top 10"
description: "The 10 fastest skaters by top speed or count of speed bursts."
api: "web"
method: "GET"
order: 18
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-speed-top-10/{positions}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/skater-speed-top-10/all/max/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-speed-top-10/{positions}/{sort-by}/now"
    example: "/v1/edge/skater-speed-top-10/all/max/now"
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
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "max"
    enum:
      - value: "max"
        label: "Max skating speed"
      - value: "over-22"
        label: "Bursts over 22 mph"
      - value: "20-22"
        label: "Bursts 20–22 mph"
      - value: "18-20"
        label: "Bursts 18–20 mph"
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

Trimmed sample from `GET /v1/edge/skater-speed-top-10/all/max/20252026/2` on 2026-12-20 (full response: 9 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Beck"
      },
      "lastName": {
        "default": "Malenstyn"
      },
      "slug": "beck-malenstyn-8479359",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/BUF/8479359.png",
      "position": "L",
      "sweaterNumber": 29,
      "team": {
        "commonName": {
          "default": "Sabres"
        },
        "placeNameWithPreposition": {
          "default": "Buffalo",
          "fr": "de Buffalo"
        },
        "abbrev": "BUF",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/BUF_light.svg",
          "dark": "https://assets.nhle.com/logos/nhl/svg/BUF_dark.svg"
        },
        "slug": "buffalo-sabres-7"
      }
    },
    "maxSpeed": {
      "imperial": 24.9389,
      "metric": 40.1352,
      "overlay": {
        "player": {
          "firstName": {
            "default": "Beck"
          },
          "lastName": {
            "default": "Malenstyn"
          }
        },
        "gameDate": "2026-03-12",
        "awayTeam": {
          "abbrev": "WSH",
          "score": 2
        },
        "homeTeam": {
          "abbrev": "BUF",
          "score": 1
        },
        "gameOutcome": {
          "lastPeriodType": "REG"
        },
        "periodDescriptor": {
          "maxRegulationPeriods": 3,
          "number": 3,
          "periodType": "REG"
        },
        "timeInPeriod": "12:05",
        "gameType": 2
      }
    },
    "burstsOver22": 14,
    "bursts20To22": 183,
    "bursts18To20": 502
  }
]
```
