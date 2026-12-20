---
title: "Roster"
description: "A team's forwards, defensemen and goalies."
api: "web"
method: "GET"
order: 47
endpoints:
  - label: "By season"
    path: "/v1/roster/{team}/{season}"
    example: "/v1/roster/TOR/20252026"
  - label: "Current"
    path: "/v1/roster/{team}/current"
    example: "/v1/roster/TOR/current"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged current and by-season entries."
---

## Response

Trimmed sample from `GET /v1/roster/TOR/20252026` on 2026-12-20 (full response: 7 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "forwards": [
    {
      "id": 8477503,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TOR/8477503.png",
      "firstName": {
        "default": "Max"
      },
      "lastName": {
        "default": "Domi"
      },
      "sweaterNumber": 11,
      "positionCode": "C",
      "shootsCatches": "L",
      "heightInInches": 70,
      "weightInPounds": 208,
      "heightInCentimeters": 178,
      "weightInKilograms": 94,
      "birthDate": "1995-03-02",
      "birthCity": {
        "default": "Winnipeg"
      },
      "birthCountry": "CAN",
      "birthStateProvince": {
        "default": "MB"
      }
    }
  ],
  "defensemen": [
    {
      "id": 8482126,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TOR/8482126.png",
      "firstName": {
        "default": "Emil"
      },
      "lastName": {
        "default": "Andrae"
      },
      "positionCode": "D",
      "shootsCatches": "L",
      "heightInInches": 69,
      "weightInPounds": 189,
      "heightInCentimeters": 175,
      "weightInKilograms": 86,
      "birthDate": "2002-02-23",
      "birthCity": {
        "default": "Vastervik",
        "cs": "Västervik",
        "fi": "Västervik",
        "sk": "Västervik",
        "sv": "Västervik"
      },
      "birthCountry": "SWE"
    }
  ],
  "goalies": [
    {
      "id": 8476932,
      "headshot": "https://assets.nhle.com/mugs/nhl/20252026/TOR/8476932.png",
      "firstName": {
        "default": "Anthony"
      },
      "lastName": {
        "default": "Stolarz"
      },
      "sweaterNumber": 41,
      "positionCode": "G",
      "shootsCatches": "L",
      "heightInInches": 78,
      "weightInPounds": 248,
      "heightInCentimeters": 198,
      "weightInKilograms": 112,
      "birthDate": "1994-01-20",
      "birthCity": {
        "default": "Edison"
      },
      "birthCountry": "USA",
      "birthStateProvince": {
        "default": "NJ"
      }
    }
  ]
}
```
