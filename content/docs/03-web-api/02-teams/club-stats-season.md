---
title: "Club stats seasons"
description: "The seasons and game types a team has stats for."
api: "web"
method: "GET"
order: 45
endpoints:
  - label: "Seasons"
    path: "/v1/club-stats-season/{team}"
    example: "/v1/club-stats-season/TOR"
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

Trimmed sample from `GET /v1/club-stats-season/TOR` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "season": 20262027,
    "gameTypes": [
      2
    ]
  }
]
```
