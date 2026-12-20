---
title: "Roster seasons"
description: "Every season a team has a roster for."
api: "web"
method: "GET"
order: 48
endpoints:
  - label: "Seasons"
    path: "/v1/roster-season/{team}"
    example: "/v1/roster-season/TOR"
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

Trimmed sample from `GET /v1/roster-season/TOR` on 2026-12-20 (full response: 892 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  19271928
]
```
