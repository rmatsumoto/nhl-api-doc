---
title: "WSC play-by-play"
description: "An alternate play-by-play feed under `/v1/wsc/` (Web Score Center)."
api: "web"
method: "GET"
order: 64
endpoints:
  - label: "WSC play-by-play"
    path: "/v1/wsc/play-by-play/{game-id}"
    example: "/v1/wsc/play-by-play/2025020204"
params:
  - name: "game-id"
    in: "path"
    type: "integer"
    required: true
    description: "10-digit game ID: season start year + 2-digit game type + 4-digit game number, e.g. `2025020204`."
    example: 2025020204
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Upstream expanded WSC as \"World Showcase\"; it is the Web Score Center feed."
---

## Response

Trimmed sample from `GET /v1/wsc/play-by-play/2025020204` on 2026-12-20 (full response: 103 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "id": 17770524,
    "eventId": 52,
    "period": 1,
    "timeInPeriod": "00:00",
    "secondsRemaining": 1200,
    "situationCode": "1551",
    "typeCode": 520,
    "typeDescKey": "period-start",
    "homeTeamDefendingSide": "right",
    "sortOrder": 8,
    "utc": "2025-11-05T00:08:29.676"
  }
]
```
