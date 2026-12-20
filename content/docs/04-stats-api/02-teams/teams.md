---
title: "Teams"
description: "Every team in the stats database, current and historical, with IDs and abbreviations."
api: "stats"
method: "GET"
order: 90
endpoints:
  - label: "Teams"
    path: "/{lang}/team"
    example: "/en/team"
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

Trimmed sample from `GET /en/team` on 2026-12-20 (full response: 7 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 32,
      "franchiseId": 27,
      "fullName": "Quebec Nordiques",
      "leagueId": 133,
      "rawTricode": "QUE",
      "triCode": "QUE"
    }
  ],
  "total": 62
}
```
