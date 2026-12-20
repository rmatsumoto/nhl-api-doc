---
title: "Standings seasons"
description: "Every season with standings, and the rules in force (ties, wild card, etc.)."
api: "web"
method: "GET"
order: 43
endpoints:
  - label: "Seasons"
    path: "/v1/standings-season"
    example: "/v1/standings-season"
params: []
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/standings-season` on 2026-12-20 (full response: 25 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "currentDate": "2026-12-20",
  "seasons": [
    {
      "id": 19171918,
      "conferencesInUse": false,
      "divisionsInUse": false,
      "pointForOTlossInUse": false,
      "regulationWinsInUse": false,
      "rowInUse": false,
      "standingsEnd": "1918-03-06",
      "standingsStart": "1917-12-19",
      "tiesInUse": true,
      "wildcardInUse": false
    }
  ]
}
```
