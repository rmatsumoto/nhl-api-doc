---
title: "Daily scores"
description: "Scores and game state for every game on a date."
api: "web"
method: "GET"
order: 57
endpoints:
  - label: "By date"
    path: "/v1/score/{date}"
    example: "/v1/score/2026-01-15"
  - label: "Current"
    path: "/v1/score/now"
    example: "/v1/score/now"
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

Trimmed sample from `GET /v1/score/2026-01-15` on 2026-12-20 (full response: 69 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "prevDate": "2026-01-14",
  "currentDate": "2026-01-15",
  "nextDate": "2026-01-16",
  "gameWeek": [
    {
      "date": "2026-01-12",
      "dayAbbrev": "MON",
      "numberOfGames": 9
    }
  ],
  "oddsPartners": [
    {
      "partnerId": 2,
      "country": "SE",
      "name": "Unibet",
      "imageUrl": "https://assets.nhle.com/betting_partner/unibet.svg",
      "siteUrl": "https://www.unibet.se/betting/sports/filter/ice_hockey/nhl/all/matches",
      "bgColor": "#14805E",
      "textColor": "#FFFFFF",
      "accentColor": "#3AAA35"
    }
  ],
  "games": [
    {
      "id": 2025020740,
      "season": 20252026,
      "gameType": 2,
      "gameDate": "2026-01-15",
      "venue": {
        "default": "KeyBank Center"
      },
      "startTimeUTC": "2026-01-16T00:00:00Z",
      "easternUTCOffset": "-05:00",
      "venueUTCOffset": "-05:00",
      "tvBroadcasts": [
        {
          "…": "5 keys"
        }
      ],
      "gameState": "OFF",
      "gameScheduleState": "OK",
      "awayTeam": {
        "id": 8,
        "name": {
          "…": "1 keys"
        },
        "abbrev": "MTL",
        "score": 3,
        "sog": 23,
        "logo": "https://assets.nhle.com/logos/nhl/svg/MTL_light.svg"
      },
      "homeTeam": {
        "id": 7,
        "name": {
          "…": "1 keys"
        },
        "abbrev": "BUF",
        "score": 5,
        "sog": 27,
        "logo": "https://assets.nhle.com/logos/nhl/svg/BUF_light.svg"
      },
      "gameCenterLink": "/gamecenter/mtl-vs-buf/2026/01/15/2025020740",
      "threeMinRecap": "/video/mtl-at-buf-recap-6387790699112",
      "threeMinRecapFr": "/fr/video/mtl-vs-buf-15-01-2026-resume-6387791488112",
      "condensedGame": "/video/mtl-at-buf-condensed-game-6387791498112",
      "clock": {
        "timeRemaining": "00:00",
        "secondsRemaining": 0,
        "running": false,
        "inIntermission": false
      },
      "neutralSite": false,
      "venueTimezone": "America/New_York",
      "period": 3,
      "periodDescriptor": {
        "number": 3,
        "periodType": "REG",
        "maxRegulationPeriods": 3
      },
      "gameOutcome": {
        "lastPeriodType": "REG"
      },
      "goals": [
        {
          "…": "21 keys"
        }
      ]
    }
  ]
}
```
