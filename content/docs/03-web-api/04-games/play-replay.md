---
title: "Play replay"
description: "Puck and player tracking for any event."
api: "web"
method: "GET"
order: 66
endpoints:
  - label: "Play replay"
    path: "/v1/ppt-replay/{game-id}/{event-number}"
    example: "/v1/ppt-replay/2025020204/383"
params:
  - name: "game-id"
    in: "path"
    type: "integer"
    required: true
    description: "10-digit game ID: season start year + 2-digit game type + 4-digit game number, e.g. `2025020204`."
    example: 2025020204
  - name: "event-number"
    in: "path"
    type: "integer"
    required: true
    description: "`eventId` from the play-by-play feed."
    example: 383
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/ppt-replay/2025020204/383` on 2026-12-20 (full response: 694 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "id": 2025020204,
  "gameDate": "2025-11-04",
  "awayTeam": {
    "id": 4,
    "name": {
      "default": "Flyers"
    },
    "abbrev": "PHI",
    "placeName": {
      "default": "Philadelphia",
      "fr": "Philadelphie"
    },
    "placeNameWithPreposition": {
      "default": "Philadelphia",
      "fr": "de Philadelphie"
    },
    "logo": "https://assets.nhle.com/logos/nhl/svg/PHI_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/PHI_dark.svg"
  },
  "homeTeam": {
    "id": 8,
    "name": {
      "default": "Canadiens"
    },
    "abbrev": "MTL",
    "placeName": {
      "default": "Montréal"
    },
    "placeNameWithPreposition": {
      "default": "Montréal",
      "fr": "de Montréal"
    },
    "logo": "https://assets.nhle.com/logos/nhl/svg/MTL_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/MTL_dark.svg"
  },
  "gameState": "OFF",
  "gameType": 2
}
```
