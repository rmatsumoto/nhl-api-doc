---
title: "Skater milestones"
description: "Skaters close to career milestones (e.g. 1,000 points)."
api: "stats"
method: "GET"
order: 85
endpoints:
  - label: "Milestones"
    path: "/{lang}/milestones/skaters"
    example: "/en/milestones/skaters"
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
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/milestones/skaters` on 2026-12-20 (full response: 111 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 1227,
      "assists": 199,
      "currentTeamId": 16,
      "firstName": "Ryan",
      "gameTypeId": 2,
      "gamesPlayed": 566,
      "goals": 76,
      "lastName": "Ellis",
      "milestone": "Assists",
      "milestoneAmount": 200,
      "playerFullName": "Ryan Ellis",
      "playerId": 8475176,
      "points": 275,
      "teamAbbrev": "CHI",
      "teamCommonName": "Blackhawks",
      "teamFullName": "Chicago Blackhawks",
      "teamPlaceName": "Chicago"
    }
  ],
  "total": 326
}
```
