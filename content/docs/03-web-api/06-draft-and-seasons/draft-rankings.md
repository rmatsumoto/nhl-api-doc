---
title: "Draft rankings"
description: "NHL Central Scouting rankings of draft prospects."
api: "web"
method: "GET"
order: 73
endpoints:
  - label: "By year"
    path: "/v1/draft/rankings/{year}/{category}"
    example: "/v1/draft/rankings/2026/1"
  - label: "Current"
    path: "/v1/draft/rankings/now"
    example: "/v1/draft/rankings/now"
params:
  - name: "year"
    in: "path"
    type: "integer"
    required: true
    description: "Draft year, e.g. `2026`."
    example: 2026
  - name: "category"
    in: "path"
    type: "integer"
    required: true
    description: "Prospect category."
    example: 1
    enum:
      - value: "1"
        label: "North American skaters"
      - value: "2"
        label: "International skaters"
      - value: "3"
        label: "North American goalies"
      - value: "4"
        label: "International goalies"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-year entries. Upstream called the first parameter `season`, but it takes a 4-digit year."
---

## Response

Trimmed sample from `GET /v1/draft/rankings/2026/1` on 2026-12-20 (full response: 75 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "draftYear": 2026,
  "categoryId": 1,
  "categoryKey": "north-american-skater",
  "draftYears": [
    2026
  ],
  "categories": [
    {
      "id": 1,
      "name": "North American Skater",
      "consumerKey": "north-american-skater"
    }
  ],
  "rankings": [
    {
      "lastName": "McKenna",
      "firstName": "Gavin",
      "positionCode": "LW",
      "shootsCatches": "L",
      "heightInInches": 71,
      "weightInPounds": 170,
      "lastAmateurClub": "PENN STATE",
      "lastAmateurLeague": "BIG10",
      "birthDate": "2007-12-20",
      "birthCity": "Whitehorse",
      "birthStateProvince": "YT",
      "birthCountry": "CAN",
      "midtermRank": 1,
      "finalRank": 1
    }
  ]
}
```
