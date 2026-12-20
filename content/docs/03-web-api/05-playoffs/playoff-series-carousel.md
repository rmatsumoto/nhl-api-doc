---
title: "Playoff series carousel"
description: "An overview of every playoff series in a season, round by round."
api: "web"
method: "GET"
order: 68
endpoints:
  - label: "Carousel"
    path: "/v1/playoff-series/carousel/{season}"
    example: "/v1/playoff-series/carousel/20252026"
params:
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/playoff-series/carousel/20252026/` on 2026-12-20 (full response: 8 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "seasonId": 20252026,
  "currentRound": 4,
  "rounds": [
    {
      "roundNumber": 1,
      "roundLabel": "1st-round",
      "roundAbbrev": "R1",
      "series": [
        {
          "seriesLetter": "A",
          "roundNumber": 1,
          "seriesLabel": "1st-round",
          "seriesLink": "/schedule/playoff-series/2026/series-a/bruins-vs-sabres",
          "bottomSeed": {
            "id": 6,
            "abbrev": "BOS",
            "wins": 2,
            "logo": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg?season=20252026",
            "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BOS_dark.svg?season=20252026"
          },
          "topSeed": {
            "id": 7,
            "abbrev": "BUF",
            "wins": 4,
            "logo": "https://assets.nhle.com/logos/nhl/svg/BUF_light.svg",
            "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BUF_dark.svg"
          },
          "neededToWin": 4,
          "winningTeamId": 7,
          "losingTeamId": 6
        }
      ]
    }
  ]
}
```
