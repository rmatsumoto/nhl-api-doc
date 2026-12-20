---
title: "Team by ID"
description: "One team by its numeric ID."
api: "stats"
method: "GET"
order: 91
endpoints:
  - label: "Team"
    path: "/{lang}/team/id/{id}"
    example: "/en/team/id/10"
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
  - name: "id"
    in: "path"
    type: "integer"
    required: true
    description: "Numeric team ID."
    example: 10
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/team/id/10` on 2026-12-20 (full response: 129 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 10,
      "franchiseId": 5,
      "fullName": "Toronto Maple Leafs",
      "leagueId": 133,
      "rawTricode": "TOR",
      "triCode": "TOR"
    }
  ],
  "total": 1
}
```
