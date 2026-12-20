---
title: "Game metadata"
description: "Teams and season info for a game."
api: "web"
method: "GET"
order: 77
endpoints:
  - label: "Game meta"
    path: "/v1/meta/game/{game-id}"
    example: "/v1/meta/game/2025020204"
params:
  - name: "game-id"
    in: "path"
    type: "integer"
    required: true
    description: "10-digit game ID: season start year + 2-digit game type + 4-digit game number, e.g. `2025020204`."
    example: 2025020204
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/meta/game/2025020204` on 2026-12-20 (full response: 366 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "teams": [
    {
      "name": {
        "default": "Philadelphia Flyers",
        "fr": "Flyers de Philadelphie"
      },
      "tricode": "PHI",
      "teamId": 4,
      "teamSlug": "philadelphia-flyers-4"
    }
  ],
  "seasonStates": {
    "date": "2025-11-04",
    "gameType": 2,
    "season": 20252026
  },
  "gameState": "OFF"
}
```
