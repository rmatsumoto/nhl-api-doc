---
title: "Goalie 5v5: top 10"
description: "The 10 best goalies at 5-on-5."
api: "web"
method: "GET"
order: 30
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-5v5-top-10/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/goalie-5v5-top-10/save-pctg/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-5v5-top-10/{sort-by}/now"
    example: "/v1/edge/goalie-5v5-top-10/save-pctg/now"
params:
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "save-pctg"
    enum:
      - value: "save-pctg"
        label: "5v5 save percentage"
      - value: "save-pctg-close"
        label: "5v5 save % when the game is close"
      - value: "shots-per-60"
        label: "5v5 shots against per 60"
      - value: "shots"
        label: "5v5 shots against"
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
  - "Added the `sort-by` values upstream was missing (`save-pctg`, `save-pctg-close`, `shots-per-60`)."
---

## Response

Trimmed sample from `GET /v1/edge/goalie-5v5-top-10/save-pctg/20252026/2` on 2026-12-20 (full response: 6 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Scott"
      },
      "lastName": {
        "default": "Wedgewood"
      },
      "slug": "scott-wedgewood-8475809",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/COL/8475809.png",
      "position": "G",
      "sweaterNumber": 41,
      "team": {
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
      }
    },
    "savePctg": 0.9274,
    "savePctgClose": 0.9293,
    "shots": 840,
    "shotsPer60": 25.042
  }
]
```
