---
title: "Team skating speed detail"
description: "A team's top skating speeds and speed-burst counts, with the 10 fastest individual bursts."
api: "web"
method: "GET"
order: 6
endpoints:
  - label: "By season"
    path: "/v1/edge/team-skating-speed-detail/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-skating-speed-detail/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-skating-speed-detail/{team-id}/now"
    example: "/v1/edge/team-skating-speed-detail/10/now"
params:
  - name: "team-id"
    in: "path"
    type: "integer"
    required: true
    description: "Numeric team ID (not the abbreviation), e.g. `10` is Toronto, `22` is Edmonton. See [Core concepts](/docs/get-started/concepts#team-ids)."
    example: 10
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
  - name: "game-type"
    in: "path"
    type: "integer"
    required: true
    description: "Game type. NHL Edge only has regular season and playoffs."
    example: 2
    enum:
      - value: "2"
        label: "Regular season"
      - value: "3"
        label: "Playoffs"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Upstream's description was copied from zone time; rewritten."
---

## Response

Trimmed sample from `GET /v1/edge/team-skating-speed-detail/10/20252026/2` on 2026-12-20 (full response: 11 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "topSkatingSpeeds": [
    {
      "player": {
        "id": 8477939,
        "firstName": {
          "…": "1 keys"
        },
        "lastName": {
          "…": "1 keys"
        },
        "slug": "william-nylander-8477939"
      },
      "gameCenterLink": "/gamecenter/sea-vs-tor/2025/10/18/2025020079",
      "gameDate": "2025-10-18",
      "gameType": 2,
      "isHomeTeam": true,
      "skatingSpeed": {
        "imperial": 23.4777,
        "metric": 37.7837
      },
      "timeInPeriod": "02:45",
      "periodDescriptor": {
        "number": 4,
        "periodType": "OT",
        "maxRegulationPeriods": 3
      },
      "homeTeam": {
        "commonName": {
          "…": "1 keys"
        },
        "placeNameWithPreposition": {
          "…": "2 keys"
        },
        "teamLogo": {
          "…": "2 keys"
        }
      },
      "awayTeam": {
        "commonName": {
          "…": "1 keys"
        },
        "placeNameWithPreposition": {
          "…": "2 keys"
        },
        "teamLogo": {
          "…": "2 keys"
        }
      }
    }
  ],
  "skatingSpeedDetails": [
    {
      "positionCode": "all",
      "maxSkatingSpeed": {
        "imperial": 24.25,
        "metric": 39.0264,
        "rank": 7,
        "leagueAvg": {
          "…": "2 keys"
        },
        "overlay": {
          "…": "8 keys"
        }
      },
      "burstsOver22": {
        "value": 64,
        "rank": 20,
        "leagueAvg": 86.0313
      },
      "bursts20To22": {
        "value": 1572,
        "rank": 19,
        "leagueAvg": 1676.6875
      },
      "bursts18To20": {
        "value": 7585,
        "rank": 22,
        "leagueAvg": 7842.0625
      }
    }
  ]
}
```
