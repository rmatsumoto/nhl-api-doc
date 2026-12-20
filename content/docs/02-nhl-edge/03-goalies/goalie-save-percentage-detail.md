---
title: "Goalie save percentage detail"
description: "A goalie's save percentage over the last 10 games, games above .900 and share of games above .900."
api: "web"
method: "GET"
order: 35
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-save-percentage-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/goalie-save-percentage-detail/8476945/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-save-percentage-detail/{player}/now"
    example: "/v1/edge/goalie-save-percentage-detail/8476945/now"
params:
  - name: "player"
    in: "path"
    type: "integer"
    required: true
    description: "NHL player ID of a goalie (e.g. 8476945 is Connor Hellebuyck)."
    example: 8476945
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

Trimmed sample from `GET /v1/edge/goalie-save-percentage-detail/8476945/20252026/2` on 2026-12-20 (full response: 7 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "savePctgLast10": [
    {
      "gameCenterLink": "/gamecenter/vgk-vs-wpg/2026/04/13/2025021290",
      "savePctg": 0.842105,
      "gameDate": "2026-04-13",
      "decision": "L",
      "playerOnHomeTeam": false,
      "homeTeam": {
        "commonName": {
          "default": "Golden Knights"
        },
        "placeNameWithPreposition": {
          "default": "Vegas",
          "fr": "de Vegas"
        },
        "abbrev": "VGK",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/VGK_light.svg",
          "dark": "https://assets.nhle.com/logos/nhl/svg/VGK_dark.svg"
        }
      },
      "awayTeam": {
        "commonName": {
          "default": "Jets"
        },
        "placeNameWithPreposition": {
          "default": "Winnipeg",
          "fr": "de Winnipeg"
        },
        "abbrev": "WPG",
        "teamLogo": {
          "light": "https://assets.nhle.com/logos/nhl/svg/WPG_light.svg",
          "dark": "https://assets.nhle.com/logos/nhl/svg/WPG_dark.svg"
        }
      }
    }
  ],
  "savePctgDetails": {
    "gamesAbove900": {
      "value": 28,
      "percentile": 0.8644,
      "leagueAvg": 13.6809
    },
    "pctgGamesAbove900": {
      "value": 0.4912,
      "percentile": 0.5085,
      "leagueAvg": 0.4901
    }
  }
}
```
