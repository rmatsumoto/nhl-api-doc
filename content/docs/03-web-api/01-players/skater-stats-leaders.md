---
title: "Skater stats leaders"
description: "Top skaters in each stat category (goals, assists, points, plus/minus, etc.)."
api: "web"
method: "GET"
order: 39
endpoints:
  - label: "By season"
    path: "/v1/skater-stats-leaders/{season}/{game-type}"
    example: "/v1/skater-stats-leaders/20252026/2?categories=goals&limit=5"
  - label: "Current"
    path: "/v1/skater-stats-leaders/current"
    example: "/v1/skater-stats-leaders/current?categories=goals&limit=5"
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
    description: "Comma-separated stat categories to return, e.g. `goals,assists`. Omit for all categories."
    example: "goals"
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

Trimmed sample from `GET /v1/skater-stats-leaders/20252026/2?categories=goals&limit=5` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "goals": [
    {
      "id": 8477492,
      "firstName": {
        "default": "Nathan"
      },
      "lastName": {
        "default": "MacKinnon"
      },
      "sweaterNumber": 29,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/COL/8477492.png",
      "teamAbbrev": "COL",
      "teamName": {
        "default": "Avalanche"
      },
      "teamLogo": "https://assets.nhle.com/logos/nhl/svg/COL_light.svg",
      "position": "C",
      "value": 53
    }
  ]
}
```
