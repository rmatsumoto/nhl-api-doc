---
title: "Standings"
description: "League standings with division, conference and wild-card ranks."
api: "web"
method: "GET"
order: 42
endpoints:
  - label: "By date"
    path: "/v1/standings/{date}"
    example: "/v1/standings/2026-01-15"
  - label: "Current"
    path: "/v1/standings/now"
    example: "/v1/standings/now"
params:
  - name: "date"
    in: "path"
    type: "string"
    required: true
    description: "Date as `YYYY-MM-DD`."
    example: "2026-01-15"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-date entries."
---

## Response

Trimmed sample from `GET /v1/standings/2026-01-15` on 2026-12-20 (full response: 57 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "wildCardIndicator": true,
  "standings": [
    {
      "…": "81 keys"
    }
  ]
}
```
