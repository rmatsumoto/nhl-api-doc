---
title: "Draft tracker"
description: "Live picks during the draft."
api: "web"
method: "GET"
order: 74
endpoints:
  - label: "Current"
    path: "/v1/draft-tracker/picks/now"
    example: "/v1/draft-tracker/picks/now"
params: []
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/draft-tracker/picks/now` on 2026-12-20 (full response: 16 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "currentDraftDate": "2026-06-26",
  "broadcastStartTimeUTC": "2026-06-26T23:00:00Z",
  "tvBroadcasts": [
    {
      "id": 281,
      "market": "N",
      "countryCode": "CA",
      "network": "TVAS",
      "sequenceNumber": 120
    }
  ],
  "logoUrl": "https://assets.nhle.com/special_event_season/20252026/svg/draft-primary-en.svg",
  "logoFrUrl": "https://assets.nhle.com/special_event_season/20252026/svg/draft-primary-fr.svg",
  "uiAccentColor": "#CBAA67",
  "round": 1,
  "state": "over",
  "picks": [
    {
      "pickInRound": 1,
      "overallPick": 1,
      "teamId": 10,
      "teamAbbrev": "TOR",
      "teamFullName": {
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
      "teamLogoLight": "https://assets.nhle.com/logos/nhl/svg/TOR_light.svg",
      "teamLogoDark": "https://assets.nhle.com/logos/nhl/svg/TOR_dark.svg",
      "state": "confirmed",
      "lastName": {
        "default": "McKenna"
      },
      "firstName": {
        "default": "Gavin"
      },
      "positionCode": "LW"
    }
  ]
}
```
