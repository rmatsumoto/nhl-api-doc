---
title: "Stats API overview"
description: "api.nhle.com/stats/rest: filterable reports behind NHL.com/stats, plus reference tables."
order: 0
---

`https://api.nhle.com/stats/rest` powers [NHL.com/stats](https://www.nhl.com/stats/). Most paths start with a language code (`en` or `fr`).

## Response shape

Most endpoints return:

```json
{ "data": [ { "...": "..." } ], "total": 123 }
```

`total` is the number of matching rows. Page through them with `start` and `limit`.

## Reports

`/skater/{report}`, `/goalie/{report}` and `/team/{report}` are the stats tables. [`/config`](/docs/stats-api/misc/config) lists every report and its columns. These endpoints are strict about their parameters. See [Skater stats report](/docs/stats-api/players/skater-stats) for a working request, and [cayenneExp filters](/docs/get-started/concepts#cayenneexp-filters) for the filter syntax.

## Errors

Bad requests return `400` with a short reason:

```json
{ "message": "Unsupported request (SORT)" }
```

The part in brackets (`PARAM`, `SORT`, `SEASON`, `GAME_TYPE`) tells you what to fix.
