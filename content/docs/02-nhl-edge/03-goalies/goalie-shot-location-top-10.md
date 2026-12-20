---
title: "Goalie shot location: top 10"
description: "The 10 best goalies against shots from a zone of the ice."
api: "web"
method: "GET"
order: 32
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-shot-location-top-10/{sort-by}/{category}/{season}/{game-type}"
    example: "/v1/edge/goalie-shot-location-top-10/save-pctg/high/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-shot-location-top-10/{sort-by}/{category}/now"
    example: "/v1/edge/goalie-shot-location-top-10/save-pctg/high/now"
params:
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "save-pctg"
    enum:
      - value: "save-pctg"
        label: "Save percentage"
      - value: "saves"
        label: "Saves"
      - value: "shots-against"
        label: "Shots against"
      - value: "goals-against"
        label: "Goals against"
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
  - "Corrected the parameter order to `{sort-by}/{category}` and filled in all values."
---

## Response

Trimmed sample from `GET /v1/edge/goalie-shot-location-top-10/save-pctg/high/20252026/2` on 2026-12-20 (full response: 6 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "id": 8478009,
      "firstName": {
        "default": "Ilya",
        "cs": "Ilja",
        "fi": "Ilja",
        "sk": "Ilja"
      },
      "lastName": {
        "default": "Sorokin"
      },
      "sweaterNumber": 30,
      "slug": "ilya-sorokin-8478009",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/NYI/8478009.png",
      "position": "G",
      "team": {
        "commonName": {
          "default": "Islanders"
        },
        "placeNameWithPreposition": {
          "default": "New York",
          "fr": "de New York"
        },
        "abbrev": "NYI",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/NYI_light.svg",
          "dark": "https://assets.nhle.com/logos/nhl/svg/NYI_dark.svg"
        }
      }
    },
    "all": 0.905882,
    "highDanger": 0.864245,
    "midRange": 0.877451,
    "longRange": 0.971429
  }
]
```
