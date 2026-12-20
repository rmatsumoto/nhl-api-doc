---
title: "Team week schedule"
description: "A team's games in the week containing a date."
api: "web"
method: "GET"
order: 52
endpoints:
  - label: "By date"
    path: "/v1/club-schedule/{team}/week/{date}"
    example: "/v1/club-schedule/TOR/week/2026-01-15"
  - label: "Current"
    path: "/v1/club-schedule/{team}/week/now"
    example: "/v1/club-schedule/TOR/week/now"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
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

Trimmed sample from `GET /v1/club-schedule/TOR/week/2026-01-15` on 2026-12-20 (full response: 9 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "previousStartDate": "2026-01-08",
  "nextStartDate": "2026-01-22",
  "calendarUrl": "https://nhl.ecal.com/tor",
  "clubTimezone": "America/Toronto",
  "clubUTCOffset": "-05:00",
  "games": [
    {
      "id": 2025020748,
      "season": 20252026,
      "gameType": 2,
      "gameDate": "2026-01-15",
      "venue": {
        "…": "1 keys"
      },
      "neutralSite": false,
      "startTimeUTC": "2026-01-16T02:30:00Z",
      "easternUTCOffset": "-05:00",
      "venueUTCOffset": "-08:00",
      "venueTimezone": "US/Pacific",
      "gameState": "OFF",
      "gameScheduleState": "OK",
      "tvBroadcasts": [
        "… 2 items"
      ],
      "awayTeam": {
        "…": "11 keys"
      },
      "homeTeam": {
        "…": "13 keys"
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
      "threeMinRecap": "/video/tor-at-vgk-recap-6387795896112",
      "condensedGameFr": "/fr/video/match-condense-maple-leafs-golden-knights-15-01-2026-6387797742112",
      "gameCenterLink": "/gamecenter/tor-vs-vgk/2026/01/15/2025020748"
    }
  ]
}
```
