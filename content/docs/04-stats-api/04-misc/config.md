---
title: "Configuration"
description: "Every report, column and filter the stats site supports. Use it to discover `report` names."
api: "stats"
method: "GET"
order: 99
endpoints:
  - label: "Config"
    path: "/{lang}/config"
    example: "/en/config"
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

Trimmed sample from `GET /en/config` on 2026-12-20 (full response: 77 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "playerReportData": {
    "summary": {
      "…": "2 keys"
    },
    "realtime": {
      "…": "2 keys"
    },
    "penalties": {
      "…": "2 keys"
    },
    "shootout": {
      "…": "2 keys"
    },
    "bios": {
      "…": "2 keys"
    },
    "shottype": {
      "…": "2 keys"
    },
    "faceoffpercentages": {
      "…": "2 keys"
    },
    "percentages": {
      "…": "2 keys"
    },
    "scoringRates": {
      "…": "2 keys"
    },
    "penaltyShots": {
      "…": "2 keys"
    },
    "puckPossessions": {
      "…": "2 keys"
    },
    "timeonice": {
      "…": "2 keys"
    },
    "summaryshooting": {
      "…": "2 keys"
    },
    "powerplay": {
      "…": "2 keys"
    },
    "goalsForAgainst": {
      "…": "2 keys"
    },
    "scoringpergame": {
      "…": "2 keys"
    },
    "penaltykill": {
      "…": "2 keys"
    },
    "faceoffwins": {
      "…": "2 keys"
    }
  },
  "goalieReportData": {
    "summary": {
      "…": "2 keys"
    },
    "shootout": {
      "…": "2 keys"
    },
    "advanced": {
      "…": "2 keys"
    },
    "bios": {
      "…": "2 keys"
    },
    "startedVsRelieved": {
      "…": "2 keys"
    },
    "savesByStrength": {
      "…": "2 keys"
    },
    "daysrest": {
      "…": "2 keys"
    },
    "penaltyShots": {
      "…": "2 keys"
    }
  },
  "teamReportData": {
    "summary": {
      "…": "2 keys"
    },
    "goalsforbystrengthgoaliepull": {
      "…": "2 keys"
    },
    "goalsagainstbystrength": {
      "…": "2 keys"
    },
    "realtime": {
      "…": "2 keys"
    },
    "penaltykilltime": {
      "…": "2 keys"
    },
    "goalgames": {
      "…": "2 keys"
    },
    "powerplaytime": {
      "…": "2 keys"
    },
    "penalties": {
      "…": "2 keys"
    },
    "shootout": {
      "…": "2 keys"
    },
    "shottype": {
      "…": "2 keys"
    },
    "faceoffpercentages": {
      "…": "2 keys"
    },
    "percentages": {
      "…": "2 keys"
    },
    "scoretrailfirst": {
      "…": "2 keys"
    },
    "daysbetweengames": {
      "…": "2 keys"
    },
    "outshootoutshotby": {
      "…": "2 keys"
    },
    "leadingtrailing": {
      "…": "2 keys"
    },
    "goalsbyperiod": {
      "…": "2 keys"
    },
    "summaryshooting": {
      "…": "2 keys"
    },
    "powerplay": {
      "…": "2 keys"
    },
    "savePercentage": {
      "…": "2 keys"
    },
    "penaltykill": {
      "…": "2 keys"
    },
    "goalsagainstbystrengthgoaliepull": {
      "…": "2 keys"
    },
    "faceoffwins": {
      "…": "2 keys"
    },
    "goalsforbystrength": {
      "…": "2 keys"
    }
  },
  "aggregatedColumns": [
    "gameId"
  ],
  "individualColumns": [
    "franchiseId"
  ]
}
```
