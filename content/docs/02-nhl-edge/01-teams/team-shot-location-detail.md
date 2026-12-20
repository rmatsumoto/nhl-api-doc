---
title: "Team shot location detail"
description: "A team's shots on goal, goals and shooting percentage for every area of the ice."
api: "web"
method: "GET"
order: 12
endpoints:
  - label: "By season"
    path: "/v1/edge/team-shot-location-detail/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-shot-location-detail/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-shot-location-detail/{team-id}/now"
    example: "/v1/edge/team-shot-location-detail/10/now"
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
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/edge/team-shot-location-detail/10/20252026/2` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "shotLocationDetails": [
    {
      "area": "Behind the Net",
      "sog": 10,
      "sogRank": 28,
      "goals": 0,
      "goalsRank": 20,
      "shootingPctg": null,
      "shootingPctgRank": null
    }
  ],
  "shotLocationTotals": [
    {
      "locationCode": "all",
      "position": "all",
      "sog": 2159,
      "sogRank": 23,
      "sogLeagueAvg": 2282.25,
      "goals": 252,
      "goalsRank": 16,
      "goalsLeagueAvg": 252.6875,
      "shootingPctg": 0.1167,
      "shootingPctgRank": 9,
      "shootingPctgLeagueAvg": 0.1107
    }
  ]
}
```
