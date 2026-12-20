---
title: "League schedule"
description: "All games in the week starting on a date, grouped by day."
api: "web"
method: "GET"
order: 53
endpoints:
  - label: "By date"
    path: "/v1/schedule/{date}"
    example: "/v1/schedule/2026-01-15"
  - label: "Current"
    path: "/v1/schedule/now"
    example: "/v1/schedule/now"
params:
  - name: "date"
    in: "path"
    type: "string"
    required: true
    description: "Date as `YYYY-MM-DD`."
    example: "2026-01-15"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-date entries."
---

## Response

Trimmed sample from `GET /v1/schedule/2026-01-15` on 2026-12-20 (full response: 100 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "nextStartDate": "2026-01-22",
  "previousStartDate": "2026-01-08",
  "gameWeek": [
    {
      "date": "2026-01-15",
      "dayAbbrev": "THU",
      "numberOfGames": 10,
      "datePromo": [],
      "games": [
        {
          "id": 2025020740,
          "season": 20252026,
          "gameType": 2,
          "venue": {
            "…": "1 keys"
          },
          "neutralSite": false,
          "startTimeUTC": "2026-01-16T00:00:00Z",
          "easternUTCOffset": "-05:00",
          "venueUTCOffset": "-05:00",
          "venueTimezone": "America/New_York",
          "gameState": "OFF",
          "gameScheduleState": "OK",
          "tvBroadcasts": [
            "… 3 items"
          ],
          "awayTeam": {
            "…": "9 keys"
          },
          "homeTeam": {
            "…": "9 keys"
          },
          "periodDescriptor": {
            "…": "3 keys"
          },
          "gameOutcome": {
            "…": "1 keys"
          },
          "winningGoalie": {
            "…": "3 keys"
          },
          "winningGoalScorer": {
            "…": "3 keys"
          },
          "threeMinRecap": "/video/mtl-at-buf-recap-6387790699112",
          "threeMinRecapFr": "/fr/video/mtl-vs-buf-15-01-2026-resume-6387791488112",
          "condensedGame": "/video/mtl-at-buf-condensed-game-6387791498112",
          "gameCenterLink": "/gamecenter/mtl-vs-buf/2026/01/15/2025020740"
        }
      ]
    }
  ],
  "preSeasonStartDate": "2025-09-20",
  "regularSeasonStartDate": "2025-10-07",
  "regularSeasonEndDate": "2026-04-17",
  "playoffEndDate": "2026-06-15",
  "numberOfGames": 55
}
```
