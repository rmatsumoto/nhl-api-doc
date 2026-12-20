---
title: "Skater leaders"
description: "League leaders for one skater stat."
api: "stats"
method: "GET"
order: 82
endpoints:
  - label: "Leaders"
    path: "/{lang}/leaders/skaters/{attribute}"
    example: "/en/leaders/skaters/points?cayenneExp=season%3D20252026%20and%20gameType%3D2"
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
    example: "points"
    enum:
      - value: "points"
        label: "Points"
      - value: "goals"
        label: "Goals"
      - value: "assists"
        label: "Assists"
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

Trimmed sample from `GET /en/leaders/skaters/points?cayenneExp=season%3D20252026%20and%20gameType%3D2` on 2026-12-20 (full response: 29 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "player": {
        "id": 8478402,
        "currentTeamId": 22,
        "firstName": "Connor",
        "fullName": "Connor McDavid",
        "lastName": "McDavid",
        "positionCode": "C",
        "sweaterNumber": 97
      },
      "points": 138,
      "team": {
        "id": 22,
        "franchiseId": 25,
        "fullName": "Edmonton Oilers",
        "leagueId": 133,
        "logos": [
          {
            "id": 8,
            "background": "light",
            "endSeason": 20102011,
            "secureUrl": "https://assets.nhle.com/logos/nhl/svg/EDM_19971998-20102011_light.svg",
            "startSeason": 19971998,
            "teamId": 22,
            "url": "http://1.cdn.nhle.com/logos/nhl/svg/EDM_19971998-20102011_light.svg"
          }
        ],
        "rawTricode": "EDM",
        "triCode": "EDM"
      }
    }
  ],
  "total": 10
}
```
