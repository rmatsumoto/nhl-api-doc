---
title: "Franchises"
description: "Every franchise, with first and last season."
api: "stats"
method: "GET"
order: 93
endpoints:
  - label: "Franchises"
    path: "/{lang}/franchise"
    example: "/en/franchise"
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

Trimmed sample from `GET /en/franchise` on 2026-12-20 (full response: 4 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 32,
      "fullName": "Anaheim Ducks",
      "teamCommonName": "Ducks",
      "teamPlaceName": "Anaheim"
    }
  ],
  "total": 40
}
```
