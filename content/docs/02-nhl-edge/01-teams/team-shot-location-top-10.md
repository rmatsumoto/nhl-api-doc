---
title: "Team shot location: top 10"
description: "The 10 teams with the most shots, goals or best shooting percentage from a zone of the ice."
api: "web"
method: "GET"
order: 11
endpoints:
  - label: "By season"
    path: "/v1/edge/team-shot-location-top-10/{positions}/{sort-by}/{category}/{season}/{game-type}"
    example: "/v1/edge/team-shot-location-top-10/all/sog/all/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-shot-location-top-10/{positions}/{sort-by}/{category}/now"
    example: "/v1/edge/team-shot-location-top-10/all/sog/all/now"
params:
  - name: "positions"
    in: "path"
    type: "string"
    required: true
    description: "Which skaters to count. This endpoint takes words, not `F`/`D`."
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
    example: "sog"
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
    example: "all"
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
  - "Corrected the parameter order to `{positions}/{sort-by}/{category}` and filled in all values (upstream had them as unknown). `positions` takes `forwards`/`defense`, not `F`/`D`."
---

## Response

Trimmed sample from `GET /v1/edge/team-shot-location-top-10/all/sog/all/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "team": {
      "id": 21,
      "commonName": {
        "default": "Avalanche"
      },
      "placeNameWithPreposition": {
        "default": "Colorado",
        "fr": "du Colorado"
      },
      "abbrev": "COL",
      "teamLogo": {
        "light": "https://assets.nhle.com/logos/nhl/svg/COL_light.svg",
        "dark": "https://assets.nhle.com/logos/nhl/svg/COL_dark.svg"
      },
      "slug": "colorado-avalanche-21"
    },
    "all": 2766,
    "highDanger": 704,
    "midRange": 875,
    "longRange": 684
  }
]
```
