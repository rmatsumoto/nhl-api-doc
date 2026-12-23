---
title: "Skater stats report"
description: "The table behind NHL.com/stats for skaters. Pick a report and filter with `cayenneExp`."
api: "stats"
method: "GET"
order: 84
endpoints:
  - label: "Report"
    path: "/{lang}/skater/{report}"
    example: "/en/skater/summary?cayenneExp=gameTypeId%3D2%20and%20seasonId%3C%3D20252026%20and%20seasonId%3E%3D20252026&isAggregate=false&isGame=false&start=0&limit=5&sort=%5B%7B%22property%22%3A%22points%22%2C%22direction%22%3A%22DESC%22%7D%2C%7B%22property%22%3A%22playerId%22%2C%22direction%22%3A%22ASC%22%7D%5D"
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
  - name: "report"
    in: "path"
    type: "string"
    required: true
    description: "Report name. The full list comes from the `config` endpoint."
    example: "summary"
    enum:
      - value: "summary"
        label: "summary"
      - value: "bios"
        label: "bios"
      - value: "faceoffpercentages"
        label: "faceoffpercentages"
      - value: "faceoffwins"
        label: "faceoffwins"
      - value: "goalsForAgainst"
        label: "goalsForAgainst"
      - value: "penalties"
        label: "penalties"
      - value: "penaltykill"
        label: "penaltykill"
      - value: "penaltyShots"
        label: "penaltyShots"
      - value: "percentages"
        label: "percentages"
      - value: "powerplay"
        label: "powerplay"
      - value: "puckPossessions"
        label: "puckPossessions"
      - value: "realtime"
        label: "realtime"
      - value: "scoringpergame"
        label: "scoringpergame"
      - value: "scoringRates"
        label: "scoringRates"
      - value: "shootout"
        label: "shootout"
      - value: "shottype"
        label: "shottype"
      - value: "summaryshooting"
        label: "summaryshooting"
      - value: "timeonice"
        label: "timeonice"
  - name: "cayenneExp"
    in: "query"
    type: "string"
    required: true
    description: "Filter. Must include `gameTypeId` and a season range, e.g. `gameTypeId=2 and seasonId<=20252026 and seasonId>=20252026`. See [cayenneExp filters](/docs/get-started/concepts#cayenneexp-filters)."
    example: "gameTypeId=2 and seasonId<=20252026 and seasonId>=20252026"
  - name: "isAggregate"
    in: "query"
    type: "boolean"
    required: true
    description: "`true` sums stats across all seasons in the range; `false` gives one row per season."
    example: "false"
  - name: "isGame"
    in: "query"
    type: "boolean"
    required: true
    description: "`true` returns one row per game instead of per season."
    example: "false"
  - name: "start"
    in: "query"
    type: "integer"
    required: true
    description: "Row offset for paging."
    example: 0
  - name: "limit"
    in: "query"
    type: "integer"
    required: true
    description: "Rows per page, from 1 to 100. Anything else, `-1` included, returns 400. Use `start` for the next page."
    example: 5
  - name: "sort"
    in: "query"
    type: "string"
    required: true
    description: "JSON array of `{property, direction}`. End with the ID field as a tie-breaker."
    example: "[{\"property\":\"points\",\"direction\":\"DESC\"},{\"property\":\"playerId\",\"direction\":\"ASC\"}]"
  - name: "factCayenneExp"
    in: "query"
    type: "string"
    required: false
    description: "Filter on the computed values, e.g. `gamesPlayed>=10`."
  - name: "include"
    in: "query"
    type: "string"
    required: false
    description: "Comma-separated fields to include."
  - name: "exclude"
    in: "query"
    type: "string"
    required: false
    description: "Comma-separated fields to exclude."
status: "working"
verified: "2026-12-23"
upstreamChanges:
  - "Listed every valid `report` name, taken from the live `config` endpoint."
  - "Documented the parameters the API now requires (`isAggregate`, `isGame`, `start`, `limit`, JSON `sort`, season range). Upstream's example returns 400."
  - "Documented the 100-row maximum per request. `limit=-1` no longer returns all rows."
---

> [!NOTE]
> Since 2026 the report endpoints reject requests that leave out any of `cayenneExp`, `isAggregate`, `isGame`, `start`, `limit` or `sort`. `cayenneExp` must give the season as a range (`seasonId<=X and seasonId>=Y`) plus `gameTypeId`; `seasonId=X` is rejected. `sort` must be a JSON array, and sorting by a stat needs a unique tie-breaker (`playerId` or `teamId`) last. Error messages name the part that failed, e.g. `Unsupported request (SORT)`.

## Response

Trimmed sample from `GET /en/skater/summary?cayenneExp=gameTypeId%3D2%20and%20seasonId%3C%3D20252026%20and%20seasonId%3E%3D20252026&isAggregate=false&isGame=false&start=0&limit=5&sort=%5B%7B%22property%22%3A%22points%22%2C%22direction%22%3A%22DESC%22%7D%2C%7B%22property%22%3A%22playerId%22%2C%22direction%22%3A%22ASC%22%7D%5D` on 2026-12-20 (full response: 2 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "assists": 90,
      "evGoals": 34,
      "evPoints": 82,
      "faceoffWinPct": 0.49512,
      "gameWinningGoals": 4,
      "gamesPlayed": 82,
      "goals": 48,
      "lastName": "McDavid",
      "otGoals": 1,
      "penaltyMinutes": 44,
      "playerId": 8478402,
      "plusMinus": 17,
      "points": 138,
      "pointsPerGame": 1.68292,
      "positionCode": "C",
      "ppGoals": 13,
      "ppPoints": 54,
      "seasonId": 20252026,
      "shGoals": 1,
      "shPoints": 2,
      "shootingPct": 0.15686,
      "shootsCatches": "L",
      "shots": 306,
      "skaterFullName": "Connor McDavid",
      "teamAbbrevs": "EDM",
      "timeOnIcePerGame": 1379.1219
    }
  ],
  "total": 940
}
```
