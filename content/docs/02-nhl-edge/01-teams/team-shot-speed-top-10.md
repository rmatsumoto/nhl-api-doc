---
title: "Team shot speed: top 10"
description: "The 10 teams with the hardest shots or the most shots in a speed band."
api: "web"
method: "GET"
order: 9
endpoints:
  - label: "By season"
    path: "/v1/edge/team-shot-speed-top-10/{positions}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/team-shot-speed-top-10/all/max/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-shot-speed-top-10/{positions}/{sort-by}/now"
    example: "/v1/edge/team-shot-speed-top-10/all/max/now"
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
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "max"
    enum:
      - value: "max"
        label: "Hardest shot"
      - value: "over-100"
        label: "Shots 100+ mph"
      - value: "90-100"
        label: "Shots 90–100 mph"
      - value: "80-90"
        label: "Shots 80–90 mph"
      - value: "70-80"
        label: "Shots 70–80 mph"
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
  - "Filled in the `sort-by` values upstream marked TODO (`over-100`, `90-100`, `80-90`, `70-80`). Open upstream PR #84 lists `90-99` etc., which return 404."
---

## Response

Trimmed sample from `GET /v1/edge/team-shot-speed-top-10/all/max/20252026/2` on 2026-12-20 (full response: 8 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "team": {
      "commonName": {
        "default": "Senators",
        "fr": "Sénateurs"
      },
      "placeNameWithPreposition": {
        "default": "Ottawa",
        "fr": "d'Ottawa"
      },
      "abbrev": "OTT",
      "teamLogo": {
        "light": "https://assets.nhle.com/logos/nhl/svg/OTT_light.svg",
        "dark": "https://assets.nhle.com/logos/nhl/svg/OTT_dark.svg"
      },
      "slug": "ottawa-senators-9"
    },
    "hardestShot": {
      "imperial": 103.51,
      "metric": 166.5832,
      "overlay": {
        "player": {
          "firstName": {
            "default": "Tyler"
          },
          "lastName": {
            "default": "Kleven"
          }
        },
        "gameDate": "2026-01-31",
        "awayTeam": {
          "abbrev": "NJD",
          "score": 1
        },
        "homeTeam": {
          "abbrev": "OTT",
          "score": 4
        },
        "gameOutcome": {
          "lastPeriodType": "REG"
        },
        "periodDescriptor": {
          "maxRegulationPeriods": 3,
          "number": 3,
          "periodType": "REG"
        },
        "timeInPeriod": "12:37",
        "gameType": 2
      }
    },
    "shotAttemptsOver100": 1,
    "shotAttempts90To100": 82,
    "shotAttempts80To90": 477,
    "shotAttempts70To80": 1090
  }
]
```
