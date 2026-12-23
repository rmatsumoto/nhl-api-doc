---
title: "Players"
description: "Search the player table with a filter. Returns at most 5 rows per request, with paging for the rest."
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
    required: true
    description: "Filter, e.g. `currentTeamId=10` or `lastName like \"%Matthews%\"`. Without one, the result is empty."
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
    description: "Rows to skip. Add 5 for each page, up to `total`."
  - name: "limit"
    in: "query"
    type: "integer"
    required: false
    description: "Rows to return, 5 at most. Higher values and `-1` still return 5."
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
verified: "2026-12-23"
upstreamChanges:
  - "Documented the 5-row maximum per request, and that a filter is needed to get any rows."
---

> [!TIP]
> Just need someone's ID? The [ID lookup](/docs/id-lookup) page searches active and past NHL players by name.

## Getting more than 5 rows

`total` in the response is the number of matching players. Request pages of 5 with `start=0`, `start=5`, `start=10` and so on until you reach it. Set `sort` too (for example `sort=id`), so the order stays the same between pages.

```bash
curl "https://api.nhle.com/stats/rest/en/players?cayenneExp=currentTeamId%3D10&sort=id&start=5"
```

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
