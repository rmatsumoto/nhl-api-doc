---
title: "Team scoreboard"
description: "Recent and upcoming games for one team, with scores."
api: "web"
method: "GET"
order: 46
endpoints:
  - label: "Current"
    path: "/v1/scoreboard/{team}/now"
    example: "/v1/scoreboard/TOR/now"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/scoreboard/TOR/now` on 2026-12-20 (full response: 17 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "focusedDate": "2026-12-21",
  "focusedDateCount": 10,
  "clubTimeZone": "America/Toronto",
  "clubUTCOffset": "-05:00",
  "clubScheduleLink": "/mapleleafs/schedule",
  "gamesByDate": [
    {
      "date": "2026-12-15",
      "games": [
        {
          "id": 2026020544,
          "season": 20262027,
          "gameType": 2,
          "gameDate": "2026-12-15",
          "gameCenterLink": "/gamecenter/tor-vs-min/2026/12/15/2026020544",
          "venue": {
            "default": "Grand Casino Arena"
          },
          "startTimeUTC": "2026-12-16T01:00:00Z",
          "easternUTCOffset": "-05:00",
          "venueUTCOffset": "-06:00",
          "tvBroadcasts": [
            {
              "id": 293,
              "market": "A",
              "countryCode": "CA",
              "network": "TSN4",
              "sequenceNumber": 137
            }
          ],
          "gameState": "OFF",
          "gameScheduleState": "OK",
          "awayTeam": {
            "id": 10,
            "name": {
              "default": "Toronto Maple Leafs",
              "fr": "Maple Leafs de Toronto"
            },
            "commonName": {
              "default": "Maple Leafs"
            },
            "placeNameWithPreposition": {
              "default": "Toronto",
              "fr": "de Toronto"
            },
            "abbrev": "TOR",
            "score": 2,
            "logo": "https://assets.nhle.com/logos/nhl/svg/TOR_light.svg"
          },
          "homeTeam": {
            "id": 30,
            "name": {
              "default": "Minnesota Wild",
              "fr": "Wild du Minnesota"
            },
            "commonName": {
              "default": "Wild"
            },
            "placeNameWithPreposition": {
              "default": "Minnesota",
              "fr": "du Minnesota"
            },
            "abbrev": "MIN",
            "score": 3,
            "logo": "https://assets.nhle.com/logos/nhl/svg/MIN_light.svg"
          },
          "period": 4,
          "periodDescriptor": {
            "number": 4,
            "periodType": "OT",
            "maxRegulationPeriods": 3
          },
          "threeMinRecap": "/video/tor-at-min-recap-6409778655112",
          "threeMinRecapFr": "/fr/video/tor-vs-min-15-12-2026-resume-6409777775112"
        }
      ]
    }
  ]
}
```
