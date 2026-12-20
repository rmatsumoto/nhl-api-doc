---
title: "Goalie stats leaders"
description: "Top goalies in each stat category (wins, GAA, save percentage, shutouts)."
api: "web"
method: "GET"
order: 40
endpoints:
  - label: "By season"
    path: "/v1/goalie-stats-leaders/{season}/{game-type}"
    example: "/v1/goalie-stats-leaders/20252026/2?categories=wins&limit=5"
  - label: "Current"
    path: "/v1/goalie-stats-leaders/current"
    example: "/v1/goalie-stats-leaders/current?categories=wins&limit=5"
params:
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
    description: "Game type."
    example: 2
    enum:
      - value: "1"
        label: "Preseason"
      - value: "2"
        label: "Regular season"
      - value: "3"
        label: "Playoffs"
  - name: "categories"
    in: "query"
    type: "string"
    required: false
    description: "Comma-separated categories, e.g. `wins,savePctg`."
    example: "wins"
  - name: "limit"
    in: "query"
    type: "integer"
    required: false
    description: "Number of players per category. `-1` returns everyone."
    example: 5
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged current and by-season entries."
---

## Response

Trimmed sample from `GET /v1/goalie-stats-leaders/20252026/2?categories=wins&limit=5` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "wins": [
    {
      "id": 8476883,
      "firstName": {
        "default": "Andrei",
        "cs": "Andrej",
        "sk": "Andrej"
      },
      "lastName": {
        "default": "Vasilevskiy",
        "cs": "Vasilevskij",
        "fi": "Vasilevski",
        "sk": "Vasilevskij"
      },
      "sweaterNumber": 88,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TBL/8476883.png",
      "teamAbbrev": "TBL",
      "teamName": {
        "default": "Lightning"
      },
      "teamLogo": "https://assets.nhle.com/logos/nhl/svg/TBL_light.svg",
      "position": "G",
      "value": 39
    }
  ]
}
```
