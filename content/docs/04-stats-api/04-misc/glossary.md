---
title: "Glossary"
description: "Definitions of every stat abbreviation."
api: "stats"
method: "GET"
order: 102
endpoints:
  - label: "Glossary"
    path: "/{lang}/glossary"
    example: "/en/glossary"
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

Trimmed sample from `GET /en/glossary` on 2026-12-20 (full response: 116 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 1046,
      "abbreviation": "General concepts",
      "definition": "Teams playing at full strength are generally playing at 5-on-5, meaning five skaters and a goalie...",
      "firstSeasonForStat": 20092010,
      "fullName": "5-on-5 stats",
      "languageCode": "en",
      "lastUpdated": "2019-11-11T13:33:12"
    }
  ],
  "total": 321
}
```
