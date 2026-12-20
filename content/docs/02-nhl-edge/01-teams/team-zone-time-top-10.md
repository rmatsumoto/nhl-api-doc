---
title: "Team zone time: top 10"
description: "The 10 teams with the highest share of time in a given zone."
api: "web"
method: "GET"
order: 7
endpoints:
  - label: "By season"
    path: "/v1/edge/team-zone-time-top-10/{strength}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/team-zone-time-top-10/all/offensive/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-zone-time-top-10/{strength}/{sort-by}/now"
    example: "/v1/edge/team-zone-time-top-10/all/offensive/now"
params:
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
    description: "Zone to rank by."
    example: "offensive"
    enum:
      - value: "offensive"
        label: "Offensive zone time"
      - value: "neutral"
        label: "Neutral zone time"
      - value: "defensive"
        label: "Defensive zone time"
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

Trimmed sample from `GET /v1/edge/team-zone-time-top-10/all/offensive/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "team": {
      "commonName": {
        "default": "Hurricanes"
      },
      "placeNameWithPreposition": {
        "default": "Carolina",
        "fr": "de la Caroline"
      },
      "abbrev": "CAR",
      "teamLogo": {
        "light": "https://assets.nhle.com/logos/nhl/svg/CAR_light.svg",
        "dark": "https://assets.nhle.com/logos/nhl/svg/CAR_dark.svg"
      },
      "slug": "carolina-hurricanes-12"
    },
    "offensiveZoneTime": 0.4554579,
    "neutralZoneTime": 0.1836144,
    "defensiveZoneTime": 0.3609277
  }
]
```
