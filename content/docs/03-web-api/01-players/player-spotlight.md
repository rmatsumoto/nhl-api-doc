---
title: "Player spotlight"
description: "The players NHL.com is currently featuring."
api: "web"
method: "GET"
order: 41
endpoints:
  - label: "Spotlight"
    path: "/v1/player-spotlight"
    example: "/v1/player-spotlight"
params: []
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/player-spotlight` on 2026-12-20 (full response: 3 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "playerId": 8484801,
    "name": {
      "default": "Macklin Celebrini"
    },
    "playerSlug": "macklin-celebrini-8484801",
    "position": "C",
    "sweaterNumber": 71,
    "teamId": 28,
    "headshot": "https://assets.nhle.com/mugs/nhl/20262027/SJS/8484801.png",
    "teamTriCode": "SJS",
    "teamLogo": "https://assets.nhle.com/logos/nhl/svg/SJS_light.svg",
    "sortId": 6
  }
]
```
