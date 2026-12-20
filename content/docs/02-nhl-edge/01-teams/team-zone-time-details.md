---
title: "Team zone time detail"
description: "A team's offensive, neutral and defensive zone time by situation."
api: "web"
method: "GET"
order: 8
endpoints:
  - label: "By season"
    path: "/v1/edge/team-zone-time-details/{team-id}/{season}/{game-type}"
    example: "/v1/edge/team-zone-time-details/10/20252026/2"
  - label: "Current season"
    path: "/v1/edge/team-zone-time-details/{team-id}/now"
    example: "/v1/edge/team-zone-time-details/10/now"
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

Trimmed sample from `GET /v1/edge/team-zone-time-details/10/20252026/2` on 2026-12-20 (full response: 1 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "zoneTimeDetails": [
    {
      "strengthCode": "all",
      "offensiveZonePctg": 0.3893713,
      "offensiveZoneRank": 32,
      "offensiveZoneLeagueAvg": 0.4154386,
      "neutralZonePctg": 0.1784391,
      "neutralZoneRank": 16,
      "neutralZoneLeagueAvg": 0.1691227,
      "defensiveZonePctg": 0.4321896,
      "defensiveZoneRank": 32,
      "defensiveZoneLeagueAvg": 0.4154386
    }
  ],
  "shotDifferential": {
    "shotAttemptDifferential": -12.195122,
    "shotAttemptDifferentialRank": 32,
    "sogDifferential": -6.109756,
    "sogDifferentialRank": 32
  }
}
```
