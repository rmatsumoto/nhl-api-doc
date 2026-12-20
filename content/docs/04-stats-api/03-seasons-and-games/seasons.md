---
title: "Seasons"
description: "Every season with dates, number of games and rule flags."
api: "stats"
method: "GET"
order: 94
endpoints:
  - label: "Seasons"
    path: "/{lang}/season"
    example: "/en/season"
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

Trimmed sample from `GET /en/season` on 2026-12-20 (full response: 64 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": 19531954,
      "allStarGameInUse": 1,
      "conferencesInUse": 0,
      "divisionsInUse": 0,
      "endDate": "1954-04-16T20:00:00",
      "entryDraftInUse": 0,
      "formattedSeasonId": "1953-54",
      "minimumPlayoffMinutesForGoalieStatsLeaders": 60,
      "minimumRegularGamesForGoalieStatsLeaders": 21,
      "nhlStanleyCupOwner": 1,
      "numberOfGames": 70,
      "olympicsParticipation": 0,
      "pointForOTLossInUse": 0,
      "preseasonStartdate": null,
      "regularSeasonEndDate": "1954-03-21T20:00:00",
      "rowInUse": 0,
      "seasonOrdinal": 37,
      "startDate": "1953-10-08T20:00:00",
      "supplementalDraftInUse": 0,
      "tiesInUse": 1,
      "totalPlayoffGames": 16,
      "totalRegularSeasonGames": 210,
      "wildcardInUse": 0
    }
  ],
  "total": 109
}
```
