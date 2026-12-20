---
title: "Partner game odds"
description: "Betting odds from NHL partners for today's games, by country."
api: "web"
method: "GET"
order: 67
endpoints:
  - label: "Current"
    path: "/v1/partner-game/{country-code}/now"
    example: "/v1/partner-game/US/now"
params:
  - name: "country-code"
    in: "path"
    type: "string"
    required: true
    description: "Two-letter country code."
    example: "US"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/partner-game/US/now` on 2026-12-20 (full response: 10 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "currentOddsDate": "2026-12-20",
  "lastUpdatedUTC": "2026-12-20T18:30:38Z",
  "bettingPartner": {
    "partnerId": 9,
    "country": "USA",
    "name": "DraftKings",
    "imageUrl": "https://assets.nhle.com/betting_partner/draftkings.svg",
    "siteUrl": "https://dksb.sng.link/As9kz/3i4d?_dl=https%3A%2F%2Fsportsbook.draftkings.com%2Fgateway%3Fs%3D3336...",
    "bgColor": "#000000",
    "textColor": "#FFFFFF",
    "accentColor": "#FFFFFF"
  },
  "games": [
    {
      "gameId": 2026020576,
      "gameType": 2,
      "startTimeUTC": "2026-12-20T18:00:00Z",
      "homeTeam": {
        "id": 6,
        "name": {
          "default": "Bruins"
        },
        "abbrev": "BOS",
        "logo": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg",
        "odds": [
          {
            "description": "OVER_UNDER",
            "value": -140.0,
            "qualifier": "O5.5"
          }
        ]
      },
      "awayTeam": {
        "id": 4,
        "name": {
          "default": "Flyers"
        },
        "abbrev": "PHI",
        "logo": "https://assets.nhle.com/logos/nhl/svg/PHI_light.svg",
        "odds": [
          {
            "description": "OVER_UNDER",
            "value": 110.0,
            "qualifier": "U5.5"
          }
        ]
      }
    }
  ]
}
```
