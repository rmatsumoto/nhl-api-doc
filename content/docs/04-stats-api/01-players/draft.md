---
title: "Draft"
description: "Draft records from the stats database."
api: "stats"
method: "GET"
order: 89
endpoints:
  - label: "Draft"
    path: "/{lang}/draft"
    example: "/en/draft"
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
  - name: "cayenneExp"
    in: "query"
    type: "string"
    required: false
    description: "Filter, e.g. `draftYear=2025`."
  - name: "limit"
    in: "query"
    type: "integer"
    required: false
    description: "Rows to return."
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/draft` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 1,
      "draftYear": 1989,
      "rounds": 12
    }
  ],
  "total": 64
}
```
