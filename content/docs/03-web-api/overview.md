---
title: "Web API overview"
description: "api-web.nhle.com: the API behind NHL.com and the NHL app."
order: 0
---

`https://api-web.nhle.com` is the API behind NHL.com and the NHL app. Paths are versioned under `/v1/`.

## Sections

- **[Players](/docs/web-api/players/player-landing):** profiles, game logs and stat leaders
- **[Teams](/docs/web-api/teams/standings):** standings, rosters, club stats, prospects, team schedules
- **[Schedule](/docs/web-api/schedule/schedule):** league schedule, calendar, TV schedule
- **[Games](/docs/web-api/games/score):** scores, play-by-play, boxscores, replays
- **[Playoffs](/docs/web-api/playoffs/playoff-bracket):** bracket, series and series schedules
- **[Draft and seasons](/docs/web-api/draft-and-seasons/seasons):** season IDs, draft rankings and picks
- **[Miscellaneous](/docs/web-api/misc/meta):** metadata, location, postal lookup

NHL Edge endpoints also live on this host. They have [their own section](/docs/nhl-edge/overview).

## Conventions

- `/now` and `/current` redirect (`307`) to a dated URL. Follow redirects.
- Upstream wrote some paths with a trailing `/` (e.g. playoff carousel). It's optional.
- Responses are compact JSON with no paging. Some, like play-by-play, run to hundreds of KB.
