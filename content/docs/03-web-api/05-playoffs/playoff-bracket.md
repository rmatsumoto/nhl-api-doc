---
title: "Playoff bracket"
description: "The playoff bracket for a year."
api: "web"
method: "GET"
order: 70
endpoints:
  - label: "Bracket"
    path: "/v1/playoff-bracket/{year}"
    example: "/v1/playoff-bracket/2026"
params:
  - name: "year"
    in: "path"
    type: "integer"
    required: true
    description: "Year the playoffs end, e.g. `2026` for the 2025-26 season."
    example: 2026
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/playoff-bracket/2026` on 2026-12-20 (full response: 15 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "bracketLogo": "https://assets.nhle.com/logos/playoffs/png/scp-20252026-horizontal-banner-en.png",
  "bracketLogoFr": "https://assets.nhle.com/logos/playoffs/png/scp-20252026-horizontal-banner-fr.png",
  "series": [
    {
      "seriesUrl": "/schedule/playoff-series/2026/series-a/bruins-vs-sabres",
      "seriesTitle": "1st Round",
      "seriesAbbrev": "R1",
      "seriesLetter": "A",
      "playoffRound": 1,
      "topSeedRank": 1,
      "topSeedRankAbbrev": "D1",
      "topSeedWins": 4,
      "bottomSeedRank": 4,
      "bottomSeedRankAbbrev": "WC1",
      "bottomSeedWins": 2,
      "winningTeamId": 7,
      "losingTeamId": 6,
      "topSeedTeam": {
        "id": 7,
        "abbrev": "BUF",
        "name": {
          "default": "Buffalo Sabres",
          "fr": "Sabres de Buffalo"
        },
        "commonName": {
          "default": "Sabres"
        },
        "placeNameWithPreposition": {
          "default": "Buffalo",
          "fr": "de Buffalo"
        },
        "logo": "https://assets.nhle.com/logos/nhl/svg/BUF_light.svg",
        "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BUF_dark.svg"
      },
      "bottomSeedTeam": {
        "id": 6,
        "abbrev": "BOS",
        "name": {
          "default": "Boston Bruins",
          "fr": "Bruins de Boston"
        },
        "commonName": {
          "default": "Bruins"
        },
        "placeNameWithPreposition": {
          "default": "Boston",
          "fr": "de Boston"
        },
        "logo": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg?season=20252026",
        "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BOS_dark.svg?season=20252026"
      }
    }
  ]
}
```
