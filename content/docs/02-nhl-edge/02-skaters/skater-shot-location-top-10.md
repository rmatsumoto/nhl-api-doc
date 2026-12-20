---
title: "Skater shot location: top 10"
description: "The 10 skaters with the most shots, goals or best shooting percentage from a zone of the ice."
api: "web"
method: "GET"
order: 24
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-shot-location-top-10/{positions}/{sort-by}/{category}/{season}/{game-type}"
    example: "/v1/edge/skater-shot-location-top-10/all/goals/high/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-shot-location-top-10/{positions}/{sort-by}/{category}/now"
    example: "/v1/edge/skater-shot-location-top-10/all/goals/high/now"
params:
  - name: "positions"
    in: "path"
    type: "string"
    required: true
    description: "Which skaters to include. This endpoint takes words, not `F`/`D`."
    example: "all"
    enum:
      - value: "all"
        label: "Forwards and defense"
      - value: "forwards"
        label: "Forwards"
      - value: "defense"
        label: "Defense"
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "goals"
    enum:
      - value: "sog"
        label: "Shots on goal"
      - value: "goals"
        label: "Goals"
      - value: "shooting-pctg"
        label: "Shooting percentage"
  - name: "category"
    in: "path"
    type: "string"
    required: true
    description: "Shot location band."
    example: "high"
    enum:
      - value: "all"
        label: "All locations"
      - value: "high"
        label: "High-danger"
      - value: "mid"
        label: "Mid-range"
      - value: "long"
        label: "Long-range"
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
  - "Corrected the parameter order and filled in all values (upstream had them as unknown)."
---

## Response

Trimmed sample from `GET /v1/edge/skater-shot-location-top-10/all/goals/high/20252026/2` on 2026-12-20 (full response: 5 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Wyatt"
      },
      "lastName": {
        "default": "Johnston"
      },
      "slug": "wyatt-johnston-8482740",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/DAL/8482740.png",
      "position": "C",
      "sweaterNumber": 53,
      "team": {
        "commonName": {
          "default": "Stars"
        },
        "placeNameWithPreposition": {
          "default": "Dallas",
          "fr": "de Dallas"
        },
        "abbrev": "DAL",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/DAL_light.svg",
          "dark": "https://assets.nhle.com/logos/nhl/svg/DAL_dark.svg"
        },
        "slug": "dallas-stars-25"
      }
    },
    "all": 45,
    "highDanger": 30,
    "midRange": 12,
    "longRange": 1
  }
]
```
