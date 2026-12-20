---
title: "Club stats"
description: "Skater and goalie stats for one team."
api: "web"
method: "GET"
order: 44
endpoints:
  - label: "By season"
    path: "/v1/club-stats/{team}/{season}/{game-type}"
    example: "/v1/club-stats/TOR/20252026/2"
  - label: "Current"
    path: "/v1/club-stats/{team}/now"
    example: "/v1/club-stats/TOR/now"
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
  - name: "game-type"
    in: "path"
    type: "integer"
    required: true
    description: "Game type."
    example: 2
    enum:
      - value: "1"
        label: "Preseason"
      - value: "2"
        label: "Regular season"
      - value: "3"
        label: "Playoffs"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-season entries."
---

## Response

Trimmed sample from `GET /v1/club-stats/TOR/20252026/2` on 2026-12-20 (full response: 17 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "season": "20252026",
  "gameType": 2,
  "skaters": [
    {
      "playerId": 8475166,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TOR/8475166.png",
      "firstName": {
        "default": "John"
      },
      "lastName": {
        "default": "Tavares"
      },
      "positionCode": "C",
      "gamesPlayed": 82,
      "goals": 31,
      "assists": 40,
      "points": 71,
      "plusMinus": -28,
      "penaltyMinutes": 28,
      "powerPlayGoals": 12,
      "shorthandedGoals": 0,
      "gameWinningGoals": 4,
      "overtimeGoals": 2,
      "shots": 192,
      "shootingPctg": 0.161458,
      "avgTimeOnIcePerGame": 1090.6463,
      "avgShiftsPerGame": 21.2195,
      "faceoffWinPctg": 0.575431
    }
  ],
  "goalies": [
    {
      "playerId": 8476932,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TOR/8476932.png",
      "firstName": {
        "default": "Anthony"
      },
      "lastName": {
        "default": "Stolarz"
      },
      "gamesPlayed": 26,
      "gamesStarted": 25,
      "wins": 10,
      "losses": 10,
      "overtimeLosses": 3,
      "goalsAgainstAverage": 3.282347,
      "savePercentage": 0.892655,
      "shotsAgainst": 708,
      "saves": 632,
      "goalsAgainst": 76,
      "shutouts": 0,
      "goals": 0,
      "assists": 0,
      "points": 0,
      "penaltyMinutes": 2,
      "timeOnIce": 83355
    }
  ]
}
```
