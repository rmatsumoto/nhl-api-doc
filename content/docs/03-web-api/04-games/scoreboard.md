---
title: "Scoreboard"
description: "The league scoreboard: games from the days around today."
api: "web"
method: "GET"
order: 58
endpoints:
  - label: "Current"
    path: "/v1/scoreboard/now"
    example: "/v1/scoreboard/now"
params: []
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/scoreboard/now` on 2026-12-20 (full response: 146 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "focusedDate": "2026-12-20",
  "focusedDateCount": 11,
  "gamesByDate": [
    {
      "date": "2026-12-17",
      "games": [
        {
          "id": 2026020551,
          "season": 20262027,
          "gameType": 2,
          "gameDate": "2026-12-17",
          "gameCenterLink": "/gamecenter/stl-vs-bos/2026/12/17/2026020551",
          "venue": {
            "default": "TD Garden"
          },
          "startTimeUTC": "2026-12-18T00:00:00Z",
          "easternUTCOffset": "-05:00",
          "venueUTCOffset": "-05:00",
          "tvBroadcasts": [
            {
              "id": 281,
              "market": "N",
              "countryCode": "CA",
              "network": "TVAS",
              "sequenceNumber": 120,
              "logoUrls": {
                "light": "https://assets.nhle.com/logos/broadcast/281-light.svg",
                "dark": "https://assets.nhle.com/logos/broadcast/281-dark.svg"
              }
            }
          ],
          "gameState": "OFF",
          "gameScheduleState": "OK",
          "awayTeam": {
            "id": 19,
            "name": {
              "default": "St. Louis Blues",
              "fr": "Blues de St. Louis"
            },
            "commonName": {
              "default": "Blues"
            },
            "placeNameWithPreposition": {
              "default": "St. Louis",
              "fr": "de St. Louis"
            },
            "abbrev": "STL",
            "score": 5,
            "logo": "https://assets.nhle.com/logos/nhl/svg/STL_light.svg"
          },
          "homeTeam": {
            "id": 6,
            "name": {
              "default": "Boston Bruins",
              "fr": "Bruins de Boston"
            },
            "commonName": {
              "default": "Bruins"
            },
            "placeNameWithPreposition": {
              "default": "Boston",
              "fr": "de Boston"
            },
            "abbrev": "BOS",
            "score": 3,
            "logo": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg"
          },
          "period": 3,
          "periodDescriptor": {
            "number": 3,
            "periodType": "REG",
            "maxRegulationPeriods": 3
          },
          "threeMinRecap": "/video/stl-at-bos-recap-6409873132112",
          "threeMinRecapFr": "/fr/video/stl-vs-bos-17-12-2026-resume-6409871567112"
        }
      ]
    }
  ]
}
```
