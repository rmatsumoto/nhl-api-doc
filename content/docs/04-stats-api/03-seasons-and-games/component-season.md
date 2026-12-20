---
title: "Component season"
description: "Season definitions used to build the stats site's season pickers."
api: "stats"
method: "GET"
order: 95
endpoints:
  - label: "Component season"
    path: "/{lang}/componentSeason"
    example: "/en/componentSeason"
params:
  - name: "lang"
    in: "path"
    type: "string"
    required: true
    description: "Language code for localized text."
    example: "en"
    enum:
      - value: "en"
        label: "English"
      - value: "fr"
        label: "French"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/componentSeason` on 2026-12-20 (full response: 90 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": "stats",
      "component": "stats",
      "gameTypeId": 2,
      "seasonId": 20262027
    }
  ],
  "total": 1
}
```
