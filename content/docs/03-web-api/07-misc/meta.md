---
title: "Meta"
description: "Display names and logos for the players, teams and season states you ask for."
api: "web"
method: "GET"
order: 76
endpoints:
  - label: "Meta"
    path: "/v1/meta"
    example: "/v1/meta?players=8478402&teams=EDM%2CTOR"
params:
  - name: "players"
    in: "query"
    type: "string"
    required: false
    description: "Comma-separated player IDs."
    example: "8478402"
  - name: "teams"
    in: "query"
    type: "string"
    required: false
    description: "Comma-separated team abbreviations."
    example: "EDM,TOR"
  - name: "seasonStates"
    in: "query"
    type: "string"
    required: false
    description: "Season states to describe."
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/meta?players=8478402&teams=EDM%2CTOR` on 2026-12-20 (full response: 550 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "players": [
    {
      "playerId": 8478402,
      "playerSlug": "connor-mcdavid-8478402",
      "actionShot": "https://assets.nhle.com/mugs/actionshots/1296x729/8478402.jpg",
      "name": {
        "default": "Connor McDavid"
      },
      "currentTeams": [
        {
          "teamId": 22,
          "abbrev": "EDM",
          "force": true
        }
      ],
      "isGoalie": false
    }
  ],
  "teams": [
    {
      "name": {
        "default": "Edmonton Oilers",
        "fr": "Oilers d'Edmonton"
      },
      "tricode": "EDM",
      "teamId": 22,
      "teamSlug": "edmonton-oilers-22"
    }
  ],
  "seasonStates": []
}
```
