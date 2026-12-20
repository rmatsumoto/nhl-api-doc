---
title: "Prospects"
description: "A team's prospects (unsigned or minor-league players)."
api: "web"
method: "GET"
order: 49
endpoints:
  - label: "Prospects"
    path: "/v1/prospects/{team}"
    example: "/v1/prospects/TOR"
params:
  - name: "team"
    in: "path"
    type: "string"
    required: true
    description: "Three-letter team abbreviation, e.g. `TOR`, `EDM`, `UTA`."
    example: "TOR"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/prospects/TOR` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "forwards": [
    {
      "id": 8479599,
      "headshot": "https://assets.nhle.com/mugs/nhl/latest/8479599.png",
      "firstName": {
        "default": "Nikolai"
      },
      "lastName": {
        "default": "Chebykin"
      },
      "positionCode": "L",
      "shootsCatches": "L",
      "heightInInches": 76,
      "weightInPounds": 223,
      "heightInCentimeters": 193,
      "weightInKilograms": 101,
      "birthDate": "1997-08-01",
      "birthCity": {
        "default": "Moscow",
        "cs": "Moskva",
        "de": "Moskau",
        "fi": "Moskova",
        "fr": "Moscou",
        "sk": "Moskva",
        "sv": "Moskva"
      },
      "birthCountry": "RUS"
    }
  ],
  "defensemen": [],
  "goalies": []
}
```
