---
title: "Goalie 5v5 detail"
description: "A goalie's 5-on-5 save percentage for the season and the last 10 games."
api: "web"
method: "GET"
order: 31
endpoints:
  - label: "By season"
    path: "/v1/edge/goalie-5v5-detail/{player}/{season}/{game-type}"
    example: "/v1/edge/goalie-5v5-detail/8476945/20252026/2"
  - label: "Current season"
    path: "/v1/edge/goalie-5v5-detail/{player}/now"
    example: "/v1/edge/goalie-5v5-detail/8476945/now"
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

Trimmed sample from `GET /v1/edge/goalie-5v5-detail/8476945/20252026/2` on 2026-12-20 (full response: 8 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "savePctg5v5Last10": [
    {
      "gameCenterLink": "/gamecenter/wpg-vs-vgk/2026/04/13/2025021290",
      "savePctg": 0.8421,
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
        },
        "slug": "vegas-golden-knights-54"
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
        },
        "slug": "winnipeg-jets-52"
      }
    }
  ],
  "savePctg5v5Details": {
    "savePctg": {
      "value": 0.9074,
      "leagueAvg": 0.904969,
      "percentile": 0.5763
    },
    "savePctgClose": {
      "value": 0.9119,
      "leagueAvg": 0.909512,
      "percentile": 0.5254
    },
    "shots": {
      "value": 1231,
      "leagueAvg": 576,
      "percentile": 0.9492
    },
    "shotsPer60": {
      "value": 26.4818,
      "leagueAvg": 26.5022,
      "percentile": 0.4237
    }
  }
}
```
