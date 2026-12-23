---
title: "Team stats report"
description: "The table behind NHL.com/stats for teams."
api: "stats"
method: "GET"
order: 92
endpoints:
  - label: "Report"
    path: "/{lang}/team/{report}"
    example: "/en/team/summary?cayenneExp=gameTypeId%3D2%20and%20seasonId%3C%3D20252026%20and%20seasonId%3E%3D20252026&isAggregate=false&isGame=false&start=0&limit=5&sort=%5B%7B%22property%22%3A%22points%22%2C%22direction%22%3A%22DESC%22%7D%2C%7B%22property%22%3A%22teamId%22%2C%22direction%22%3A%22ASC%22%7D%5D"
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
    description: "Report name."
    example: "summary"
    enum:
      - value: "summary"
        label: "summary"
      - value: "daysbetweengames"
        label: "daysbetweengames"
      - value: "faceoffpercentages"
        label: "faceoffpercentages"
      - value: "faceoffwins"
        label: "faceoffwins"
      - value: "goalgames"
        label: "goalgames"
      - value: "goalsagainstbystrength"
        label: "goalsagainstbystrength"
      - value: "goalsagainstbystrengthgoaliepull"
        label: "goalsagainstbystrengthgoaliepull"
      - value: "goalsbyperiod"
        label: "goalsbyperiod"
      - value: "goalsforbystrength"
        label: "goalsforbystrength"
      - value: "goalsforbystrengthgoaliepull"
        label: "goalsforbystrengthgoaliepull"
      - value: "leadingtrailing"
        label: "leadingtrailing"
      - value: "outshootoutshotby"
        label: "outshootoutshotby"
      - value: "penalties"
        label: "penalties"
      - value: "penaltykill"
        label: "penaltykill"
      - value: "penaltykilltime"
        label: "penaltykilltime"
      - value: "percentages"
        label: "percentages"
      - value: "powerplay"
        label: "powerplay"
      - value: "powerplaytime"
        label: "powerplaytime"
      - value: "realtime"
        label: "realtime"
      - value: "savePercentage"
        label: "savePercentage"
      - value: "scoretrailfirst"
        label: "scoretrailfirst"
      - value: "shootout"
        label: "shootout"
      - value: "shottype"
        label: "shottype"
      - value: "summaryshooting"
        label: "summaryshooting"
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
    example: "[{\"property\":\"points\",\"direction\":\"DESC\"},{\"property\":\"teamId\",\"direction\":\"ASC\"}]"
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
  - "Listed every valid `report` name."
  - "Documented the parameters the API now requires. Upstream's example returns 400."
  - "Documented the 100-row maximum per request. `limit=-1` no longer returns all rows."
---

> [!NOTE]
> Since 2026 the report endpoints reject requests that leave out any of `cayenneExp`, `isAggregate`, `isGame`, `start`, `limit` or `sort`. `cayenneExp` must give the season as a range (`seasonId<=X and seasonId>=Y`) plus `gameTypeId`; `seasonId=X` is rejected. `sort` must be a JSON array, and sorting by a stat needs a unique tie-breaker (`playerId` or `teamId`) last. Error messages name the part that failed, e.g. `Unsupported request (SORT)`.

## Response

Trimmed sample from `GET /en/team/summary?cayenneExp=gameTypeId%3D2%20and%20seasonId%3C%3D20252026%20and%20seasonId%3E%3D20252026&isAggregate=false&isGame=false&start=0&limit=5&sort=%5B%7B%22property%22%3A%22points%22%2C%22direction%22%3A%22DESC%22%7D%2C%7B%22property%22%3A%22teamId%22%2C%22direction%22%3A%22ASC%22%7D%5D` on 2026-12-20 (full response: 3 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "faceoffWinPct": 0.512164,
      "gamesPlayed": 82,
      "goalsAgainst": 197,
      "goalsAgainstPerGame": 2.40243,
      "goalsFor": 298,
      "goalsForPerGame": 3.63414,
      "losses": 16,
      "otLosses": 11,
      "penaltyKillNetPct": 0.8547,
      "penaltyKillPct": 0.846154,
      "pointPct": 0.7378,
      "points": 121,
      "powerPlayNetPct": 0.121673,
      "powerPlayPct": 0.171102,
      "regulationAndOtWins": 51,
      "seasonId": 20252026,
      "shotsAgainstPerGame": 26.13414,
      "shotsForPerGame": 33.7317,
      "teamFullName": "Colorado Avalanche",
      "teamId": 21,
      "teamShutouts": 8,
      "ties": null,
      "wins": 55,
      "winsInRegulation": 48,
      "winsInShootout": 4
    }
  ],
  "total": 32
}
```
