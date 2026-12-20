---
title: "Goalie leaders"
description: "League leaders for one goalie stat."
api: "stats"
method: "GET"
order: 83
endpoints:
  - label: "Leaders"
    path: "/{lang}/leaders/goalies/{attribute}"
    example: "/en/leaders/goalies/gaa?cayenneExp=season%3D20252026%20and%20gameType%3D2"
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
  - name: "attribute"
    in: "path"
    type: "string"
    required: true
    description: "Stat to rank by."
    example: "gaa"
    enum:
      - value: "gaa"
        label: "Goals against average"
      - value: "savePctg"
        label: "Save percentage"
      - value: "shutouts"
        label: "Shutouts"
      - value: "wins"
        label: "Wins"
  - name: "cayenneExp"
    in: "query"
    type: "string"
    required: true
    description: "Required. One season and game type: `season=20252026 and gameType=2`."
    example: "season=20252026 and gameType=2"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "`cayenneExp` with a single season is now required; without it the API returns 400."
---

## Response

Trimmed sample from `GET /en/leaders/goalies/gaa?cayenneExp=season%3D20252026%20and%20gameType%3D2` on 2026-12-20 (full response: 26 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "gaa": 0.0,
      "player": {
        "id": 8480022,
        "currentTeamId": 6,
        "firstName": "Michael",
        "fullName": "Michael DiPietro",
        "lastName": "DiPietro",
        "positionCode": "G",
        "sweaterNumber": 30
      },
      "team": {
        "id": 6,
        "franchiseId": 6,
        "fullName": "Boston Bruins",
        "leagueId": 133,
        "logos": [
          {
            "id": 2,
            "background": "dark",
            "endSeason": 19941995,
            "secureUrl": "https://assets.nhle.com/logos/nhl/svg/BOS_19551956-19941995_dark.svg",
            "startSeason": 19551956,
            "teamId": 6,
            "url": "http://3.cdn.nhle.com/logos/nhl/svg/BOS_19551956-19941995_dark.svg"
          }
        ],
        "rawTricode": "BOS",
        "triCode": "BOS"
      }
    }
  ],
  "total": 10
}
```
