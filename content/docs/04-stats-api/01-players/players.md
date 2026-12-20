---
title: "Players"
description: "Search the player table with filters. Returns 5 rows unless you set `limit`."
api: "stats"
method: "GET"
order: 81
endpoints:
  - label: "Players"
    path: "/{lang}/players"
    example: "/en/players?cayenneExp=currentTeamId%3D10&sort=lastName&limit=5"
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
    description: "Filter, e.g. `currentTeamId=10` or `lastName like \"%Matthews%\"`."
    example: "currentTeamId=10"
  - name: "sort"
    in: "query"
    type: "string"
    required: false
    description: "Field to sort by."
    example: "lastName"
  - name: "dir"
    in: "query"
    type: "string"
    required: false
    description: "Sort direction."
    enum:
      - value: "ASC"
        label: "Ascending"
      - value: "DESC"
        label: "Descending"
  - name: "start"
    in: "query"
    type: "integer"
    required: false
    description: "Row offset."
  - name: "limit"
    in: "query"
    type: "integer"
    required: false
    description: "Rows to return. `-1` for all."
    example: 5
  - name: "include"
    in: "query"
    type: "string"
    required: false
    description: "Fields to include."
  - name: "exclude"
    in: "query"
    type: "string"
    required: false
    description: "Fields to exclude."
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/players?cayenneExp=currentTeamId%3D10&sort=lastName&limit=5` on 2026-12-20 (full response: 739 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 8486235,
      "currentTeamId": 10,
      "firstName": "Juuso",
      "fullName": "Juuso Ainasto",
      "lastName": "Ainasto",
      "positionCode": "G",
      "sweaterNumber": null
    }
  ],
  "total": 79
}
```
