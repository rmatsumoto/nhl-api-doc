---
title: "Playoff series metadata"
description: "Teams, seeds and series info for one series."
api: "web"
method: "GET"
order: 71
endpoints:
  - label: "Series meta"
    path: "/v1/meta/playoff-series/{year}/{series-letter}"
    example: "/v1/meta/playoff-series/2026/a"
params:
  - name: "year"
    in: "path"
    type: "integer"
    required: true
    description: "Year the playoffs end."
    example: 2026
  - name: "series-letter"
    in: "path"
    type: "string"
    required: true
    description: "Series letter, `a` to `o`."
    example: "a"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/meta/playoff-series/2026/a` on 2026-12-20 (full response: 343 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seriesTitle": "1st Round",
  "teams": {
    "topSeed": {
      "name": {
        "default": "Buffalo Sabres",
        "fr": "Sabres de Buffalo"
      },
      "commonName": {
        "default": "Sabres"
      },
      "tricode": "BUF",
      "teamSlug": "buffalo-sabres-7"
    },
    "bottomSeed": {
      "name": {
        "default": "Boston Bruins",
        "fr": "Bruins de Boston"
      },
      "commonName": {
        "default": "Bruins"
      },
      "tricode": "BOS",
      "teamSlug": "boston-bruins-6"
    }
  }
}
```
