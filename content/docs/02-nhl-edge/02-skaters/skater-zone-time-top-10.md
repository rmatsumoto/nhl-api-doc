---
title: "Skater zone time: top 10"
description: "The 10 skaters with the highest share of time in a given zone."
api: "web"
method: "GET"
order: 20
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-zone-time-top-10/{positions}/{strength}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/skater-zone-time-top-10/all/all/offensive/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-zone-time-top-10/{positions}/{strength}/{sort-by}/now"
    example: "/v1/edge/skater-zone-time-top-10/all/all/offensive/now"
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
upstreamChanges:
  - "Upstream's description said \"fastest skaters\"; rewritten."
---

## Response

Trimmed sample from `GET /v1/edge/skater-zone-time-top-10/all/all/offensive/20252026/2` on 2026-12-20 (full response: 6 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Shayne"
      },
      "lastName": {
        "default": "Gostisbehere"
      },
      "slug": "shayne-gostisbehere-8476906",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/CAR/8476906.png",
      "position": "D",
      "sweaterNumber": 4,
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
      }
    },
    "offensiveZoneTime": 0.49576938,
    "neutralZoneTime": 0.17822173,
    "defensiveZoneTime": 0.32600889
  }
]
```
