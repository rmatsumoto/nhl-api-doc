---
title: "Games"
description: "Basic info for a game from the stats database: date, teams, score, season."
api: "stats"
method: "GET"
order: 96
endpoints:
  - label: "Games"
    path: "/{lang}/game"
    example: "/en/game?cayenneExp=id%3D2025020204"
params:
  - name: "lang"
    in: "path"
    type: "string"
    required: true
    description: "Language code for localized text."
    example: "en"
    enum:
      - value: "en"
        label: "English"
      - value: "fr"
        label: "French"
  - name: "cayenneExp"
    in: "query"
    type: "string"
    required: true
    description: "Filter by game ID, e.g. `id=2025020204`. Season and date filters now return `Invalid filter`."
    example: "id=2025020204"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Upstream's unfiltered example now returns an empty or invalid result; documented the filter that works."
---

> [!NOTE]
> As of December 2026 this endpoint only accepted `id=` filters; `season`, `gameType` and `gameDate` filters returned 400 `Invalid filter`.

## Response

Trimmed sample from `GET /en/game?cayenneExp=id%3D2025020204` on 2026-12-20 (full response: 268 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 2025020204,
      "easternStartTime": "2025-11-04T19:00:00",
      "gameDate": "2025-11-04",
      "gameNumber": 204,
      "gameScheduleStateId": 1,
      "gameStateId": 7,
      "gameType": 2,
      "homeScore": 4,
      "homeTeamId": 8,
      "period": 5,
      "season": 20252026,
      "visitingScore": 5,
      "visitingTeamId": 4
    }
  ],
  "total": 1
}
```
