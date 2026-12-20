---
title: "Draft picks"
description: "Every pick in a draft, or one round of it."
api: "web"
method: "GET"
order: 75
endpoints:
  - label: "By year"
    path: "/v1/draft/picks/{year}/{round}"
    example: "/v1/draft/picks/2026/all"
  - label: "Current"
    path: "/v1/draft/picks/now"
    example: "/v1/draft/picks/now"
params:
  - name: "year"
    in: "path"
    type: "integer"
    required: true
    description: "Draft year."
    example: 2026
  - name: "round"
    in: "path"
    type: "string"
    required: true
    description: "Round number `1`–`7`, or `all`."
    example: "all"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-year entries."
---

## Response

Trimmed sample from `GET /v1/draft/picks/2026/all` on 2026-12-20 (full response: 143 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "broadcastStartTimeUTC": "2026-06-26T23:00:00Z",
  "draftYear": 2026,
  "draftYears": [
    1979
  ],
  "selectableRounds": [
    1
  ],
  "state": "over",
  "picks": [
    {
      "round": 1,
      "pickInRound": 1,
      "overallPick": 1,
      "teamId": 10,
      "teamAbbrev": "TOR",
      "teamName": {
        "default": "Toronto Maple Leafs",
        "fr": "Maple Leafs de Toronto"
      },
      "teamCommonName": {
        "default": "Maple Leafs"
      },
      "teamPlaceNameWithPreposition": {
        "default": "Toronto",
        "fr": "de Toronto"
      },
      "displayAbbrev": {
        "default": "TOR"
      },
      "teamLogoLight": "https://assets.nhle.com/logos/nhl/svg/TOR_light.svg",
      "teamLogoDark": "https://assets.nhle.com/logos/nhl/svg/TOR_dark.svg",
      "teamPickHistory": "TOR",
      "firstName": {
        "default": "Gavin"
      },
      "lastName": {
        "default": "McKenna"
      },
      "positionCode": "LW",
      "countryCode": "CAN",
      "height": 72,
      "weight": 170,
      "amateurLeague": "BIG10",
      "amateurClubName": "PENN STATE"
    }
  ]
}
```
