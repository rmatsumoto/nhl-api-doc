---
title: "Skater zone time detail"
description: "A skater's zone time by situation, plus offensive/neutral/defensive zone starts."
api: "web"
method: "GET"
order: 21
endpoints:
  - label: "By season"
    path: "/v1/edge/skater-zone-time/{player}/{season}/{game-type}"
    example: "/v1/edge/skater-zone-time/8478402/20252026/2"
  - label: "Current season"
    path: "/v1/edge/skater-zone-time/{player}/now"
    example: "/v1/edge/skater-zone-time/8478402/now"
params:
  - name: "player"
    in: "path"
    type: "integer"
    required: true
    description: "NHL player ID (e.g. 8478402 is Connor McDavid). Find IDs in roster, search or leaders responses."
    example: 8478402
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

Trimmed sample from `GET /v1/edge/skater-zone-time/8478402/20252026/2` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "zoneTimeDetails": [
    {
      "strengthCode": "all",
      "offensiveZonePctg": 0.47687929,
      "offensiveZonePercentile": 0.9788235294118,
      "offensiveZoneLeagueAvg": 0.43087924,
      "neutralZonePctg": 0.16919112,
      "neutralZonePercentile": 0.0541176470588,
      "neutralZoneLeagueAvg": 0.16794965,
      "defensiveZonePctg": 0.35392959,
      "defensiveZonePercentile": 0.9576470588235,
      "defensiveZoneLeagueAvg": 0.4011711
    }
  ],
  "zoneStarts": {
    "offensiveZoneStartsPctg": 0.4407,
    "offensiveZoneStartsPctgPercentile": 0.9537,
    "neutralZoneStartsPctg": 0.3183,
    "neutralZoneStartsPctgPercentile": 0.2819,
    "defensiveZoneStartsPctg": 0.2476,
    "defensiveZoneStartsPctgPercentile": 0.9383
  }
}
```
