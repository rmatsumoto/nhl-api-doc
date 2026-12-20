---
title: "Goalie save percentage: top 10"
description: "The 10 goalies with the most games above .900, or the highest share of them."
api: "web"
method: "GET"
order: 34
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-edge-save-pctg-top-10/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/goalie-edge-save-pctg-top-10/games/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-edge-save-pctg-top-10/{sort-by}/now"
    example: "/v1/edge/goalie-edge-save-pctg-top-10/games/now"
params:
  - name: "sort-by"
    in: "path"
    type: "string"
    required: true
    description: "Ranking metric."
    example: "games"
    enum:
      - value: "games"
        label: "Games above .900"
      - value: "pctg"
        label: "Share of games above .900"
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
  - "Upstream marked this endpoint unknown; documented its `sort-by` values (`games`, `pctg`)."
---

## Response

Trimmed sample from `GET /v1/edge/goalie-edge-save-pctg-top-10/games/20252026/2` on 2026-12-20 (full response: 6 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "player": {
      "firstName": {
        "default": "Jeremy"
      },
      "lastName": {
        "default": "Swayman"
      },
      "slug": "jeremy-swayman-8480280",
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/BOS/8480280.png",
      "position": "G",
      "sweaterNumber": 1,
      "team": {
        "commonName": {
          "default": "Bruins"
        },
        "placeNameWithPreposition": {
          "default": "Boston",
          "fr": "de Boston"
        },
        "abbrev": "BOS",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg?season=20252026",
          "dark": "https://assets.nhle.com/logos/nhl/svg/BOS_dark.svg?season=20252026"
        },
        "slug": "boston-bruins-6"
      }
    },
    "gamesOver900": 38,
    "pctgGamesOver900": 0.7037
  }
]
```
