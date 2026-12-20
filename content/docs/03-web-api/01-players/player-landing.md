---
title: "Player profile"
description: "Everything on a player's NHL.com page: bio, draft details, career and season totals, last 5 games, awards."
api: "web"
method: "GET"
order: 37
endpoints:
  - label: "Profile"
    path: "/v1/player/{player}/landing"
    example: "/v1/player/8478402/landing"
params:
  - name: "player"
    in: "path"
    type: "integer"
    required: true
    description: "NHL player ID (e.g. 8478402 is Connor McDavid). Find IDs in roster, search or leaders responses."
    example: 8478402
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/player/8478402/landing` on 2026-12-20 (full response: 24 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "playerId": 8478402,
  "isActive": true,
  "currentTeamId": 22,
  "currentTeamAbbrev": "EDM",
  "fullTeamName": {
    "default": "Edmonton Oilers",
    "fr": "Oilers d'Edmonton"
  },
  "teamCommonName": {
    "default": "Oilers"
  },
  "teamPlaceNameWithPreposition": {
    "default": "Edmonton",
    "fr": "d'Edmonton"
  },
  "firstName": {
    "default": "Connor"
  },
  "lastName": {
    "default": "McDavid"
  },
  "badges": [],
  "teamLogo": "https://assets.nhle.com/logos/nhl/svg/EDM_light.svg",
  "sweaterNumber": 97,
  "position": "C",
  "headshot": "https://assets.nhle.com/mugs/nhl/20262027/EDM/8478402.png",
  "heroImage": "https://assets.nhle.com/mugs/actionshots/1296x729/8478402.jpg",
  "heightInInches": 74,
  "heightInCentimeters": 188,
  "weightInPounds": 190,
  "weightInKilograms": 86,
  "birthDate": "1997-01-13",
  "birthCity": {
    "default": "Richmond Hill"
  },
  "birthStateProvince": {
    "default": "Ontario"
  },
  "birthCountry": "CAN",
  "shootsCatches": "L",
  "draftDetails": {
    "year": 2015,
    "teamAbbrev": "EDM",
    "round": 1,
    "pickInRound": 1,
    "overallPick": 1
  },
  "playerSlug": "connor-mcdavid-8478402",
  "inTop100AllTime": 0,
  "inHHOF": 0,
  "featuredStats": {
    "season": 20262027,
    "regularSeason": {
      "…": "2 keys"
    }
  },
  "careerTotals": {
    "regularSeason": {
      "…": "16 keys"
    },
    "playoffs": {
      "…": "16 keys"
    }
  },
  "shopLink": "#TODO",
  "twitterLink": "#TODO",
  "watchLink": "#TODO",
  "last5Games": [
    {
      "…": "16 keys"
    }
  ],
  "seasonTotals": [
    {
      "…": "10 keys"
    }
  ],
  "awards": [
    {
      "…": "2 keys"
    }
  ],
  "currentTeamRoster": [
    {
      "…": "4 keys"
    }
  ]
}
```
