---
title: "Playoff series schedule"
description: "The games in one playoff series."
api: "web"
method: "GET"
order: 69
endpoints:
  - label: "Series schedule"
    path: "/v1/schedule/playoff-series/{season}/{series-letter}"
    example: "/v1/schedule/playoff-series/20252026/a"
params:
  - name: "season"
    in: "path"
    type: "integer"
    required: true
    description: "Season as `YYYYYYYY`: start year then end year, e.g. `20252026`."
    example: 20252026
  - name: "series-letter"
    in: "path"
    type: "string"
    required: true
    description: "Series letter, `a` to `o`, in bracket order (round 1 is `a`–`h`)."
    example: "a"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/schedule/playoff-series/20252026/a/` on 2026-12-20 (full response: 14 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "round": 1,
  "roundAbbrev": "R1",
  "roundLabel": "1st-round",
  "seriesLetter": "A",
  "seriesLogo": "https://assets.nhle.com/logos/playoffs/png/2026-playoffs-1995x266-en.png",
  "seriesLogoFr": "https://assets.nhle.com/logos/playoffs/png/2026-playoffs-3602x266-fr.png",
  "neededToWin": 4,
  "length": 7,
  "bottomSeedTeam": {
    "id": 6,
    "name": {
      "…": "1 keys"
    },
    "abbrev": "BOS",
    "placeName": {
      "…": "1 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    },
    "conference": {
      "…": "2 keys"
    },
    "record": "2-4",
    "seriesWins": 2,
    "divisionAbbrev": "A",
    "seed": 4,
    "logo": "https://assets.nhle.com/logos/nhl/svg/BOS_light.svg?season=20252026",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BOS_dark.svg?season=20252026"
  },
  "topSeedTeam": {
    "id": 7,
    "name": {
      "…": "1 keys"
    },
    "abbrev": "BUF",
    "placeName": {
      "…": "1 keys"
    },
    "placeNameWithPreposition": {
      "…": "2 keys"
    },
    "conference": {
      "…": "2 keys"
    },
    "record": "7-6",
    "seriesWins": 4,
    "divisionAbbrev": "A",
    "seed": 1,
    "logo": "https://assets.nhle.com/logos/nhl/svg/BUF_light.svg",
    "darkLogo": "https://assets.nhle.com/logos/nhl/svg/BUF_dark.svg"
  },
  "games": [
    {
      "…": "20 keys"
    }
  ],
  "fullCoverageUrl": {
    "cs": "https://www.nhl.com/cs/playoffs/2026/series-a-coverage",
    "de": "https://www.nhl.com/de/playoffs/2026/series-a-coverage",
    "fi": "https://www.nhl.com/fi/playoffs/2026/series-a-coverage",
    "sv": "https://www.nhl.com/sv/playoffs/2026/series-a-coverage",
    "sk": "https://www.nhl.com/sk/playoffs/2026/series-a-coverage",
    "en": "https://www.nhl.com/playoffs/2026/series-a-coverage",
    "fr": "https://www.nhl.com/fr/playoffs/2026/series-a-coverage",
    "es": "https://www.nhl.com/es/playoffs/2026/series-a-coverage"
  }
}
```
