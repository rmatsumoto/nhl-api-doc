---
title: "Goalie milestones"
description: "Goalies close to career milestones."
api: "stats"
method: "GET"
order: 88
endpoints:
  - label: "Milestones"
    path: "/{lang}/milestones/goalies"
    example: "/en/milestones/goalies"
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

Trimmed sample from `GET /en/milestones/goalies` on 2026-12-20 (full response: 18 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 535,
      "currentTeamId": 18,
      "firstName": "Juuse",
      "gameTypeId": 2,
      "gamesPlayed": 494,
      "lastName": "Saros",
      "milestone": "Shutouts",
      "milestoneAmount": 30,
      "playerFullName": "Juuse Saros",
      "playerId": 8477424,
      "so": 29,
      "teamAbbrev": "NSH",
      "teamCommonName": "Predators",
      "teamFullName": "Nashville Predators",
      "teamPlaceName": "Nashville",
      "toiMinutes": 28437,
      "wins": 243
    }
  ],
  "total": 53
}
```
