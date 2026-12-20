---
title: "Shift charts"
description: "Every shift for every player in a game: start, end, duration, period."
api: "stats"
method: "GET"
order: 98
endpoints:
  - label: "Shift charts"
    path: "/{lang}/shiftcharts"
    example: "/en/shiftcharts?cayenneExp=gameId%3D2025020204"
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
    description: "Must select a game, e.g. `gameId=2025020204`."
    example: "gameId=2025020204"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

> [!NOTE]
> Some games return an empty `data` array even though play-by-play exists (upstream issue #87).

## Response

Trimmed sample from `GET /en/shiftcharts?cayenneExp=gameId%3D2025020204` on 2026-12-20 (full response: 282 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 15691485,
      "detailCode": 0,
      "duration": "00:46",
      "endTime": "03:07",
      "eventDescription": null,
      "eventDetails": null,
      "eventNumber": 85,
      "firstName": "Nicolas",
      "gameId": 2025020204,
      "hexValue": "#FA4616",
      "lastName": "Deslauriers",
      "period": 1,
      "playerId": 8475235,
      "shiftNumber": 1,
      "startTime": "02:21",
      "teamAbbrev": "PHI",
      "teamId": 4,
      "teamName": "Philadelphia Flyers",
      "typeCode": 517
    }
  ],
  "total": 808
}
```
