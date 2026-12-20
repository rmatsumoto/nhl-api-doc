---
title: "Team season schedule"
description: "Every game on a team's schedule for a season."
api: "web"
method: "GET"
order: 50
endpoints:
  - label: "By season"
    path: "/v1/club-schedule-season/{team}/{season}"
    example: "/v1/club-schedule-season/TOR/20252026"
  - label: "Current"
    path: "/v1/club-schedule-season/{team}/now"
    example: "/v1/club-schedule-season/TOR/now"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-season entries."
---

## Response

Trimmed sample from `GET /v1/club-schedule-season/TOR/20252026` on 2026-12-20 (full response: 180 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "previousSeason": 20242025,
  "currentSeason": 20252026,
  "nextSeason": 20262027,
  "clubTimezone": "America/Toronto",
  "clubUTCOffset": "-04:00",
  "games": [
    {
      "id": 2025010010,
      "season": 20252026,
      "gameType": 1,
      "gameDate": "2025-09-21",
      "venue": {
        "…": "2 keys"
      },
      "neutralSite": false,
      "startTimeUTC": "2025-09-21T19:00:00Z",
      "easternUTCOffset": "-04:00",
      "venueUTCOffset": "-04:00",
      "venueTimezone": "US/Eastern",
      "gameState": "FINAL",
      "gameScheduleState": "OK",
      "tvBroadcasts": [
        "… 1 items"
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
      "threeMinRecap": "/video/tor-at-ott-recap-6379896103112",
      "gameCenterLink": "/gamecenter/tor-vs-ott/2025/09/21/2025010010"
    }
  ]
}
```
