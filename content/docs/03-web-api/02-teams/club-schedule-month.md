---
title: "Team month schedule"
description: "A team's games in one month."
api: "web"
method: "GET"
order: 51
endpoints:
  - label: "By month"
    path: "/v1/club-schedule/{team}/month/{month}"
    example: "/v1/club-schedule/TOR/month/2026-01"
  - label: "Current"
    path: "/v1/club-schedule/{team}/month/now"
    example: "/v1/club-schedule/TOR/month/now"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
  - name: "month"
    in: "path"
    type: "string"
    required: true
    description: "Month as `YYYY-MM`."
    example: "2026-01"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-month entries."
---

## Response

Trimmed sample from `GET /v1/club-schedule/TOR/month/2026-01` on 2026-12-20 (full response: 34 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "previousMonth": "2025-12",
  "currentMonth": "2026-01",
  "nextMonth": "2026-02",
  "calendarUrl": "https://nhl.ecal.com/tor",
  "clubTimezone": "America/Toronto",
  "clubUTCOffset": "-05:00",
  "games": [
    {
      "id": 2025020634,
      "season": 20252026,
      "gameType": 2,
      "gameDate": "2026-01-01",
      "venue": {
        "…": "1 keys"
      },
      "neutralSite": false,
      "startTimeUTC": "2026-01-02T00:00:00Z",
      "easternUTCOffset": "-05:00",
      "venueUTCOffset": "-05:00",
      "venueTimezone": "America/Toronto",
      "gameState": "OFF",
      "gameScheduleState": "OK",
      "tvBroadcasts": [
        "… 3 items"
      ],
      "awayTeam": {
        "…": "9 keys"
      },
      "homeTeam": {
        "…": "11 keys"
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
      "threeMinRecap": "/video/wpg-at-tor-recap-6387148081112",
      "threeMinRecapFr": "/fr/video/wpg-vs-tor-01-01-2026-resume-6387149051112",
      "condensedGame": "/video/wpg-at-tor-condensed-game-6387148280112",
      "condensedGameFr": "/fr/video/match-condense-jets-maple-leafs-01-01-2026-6387150022112",
      "gameCenterLink": "/gamecenter/wpg-vs-tor/2026/01/01/2025020634"
    }
  ]
}
```
