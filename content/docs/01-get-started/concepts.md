---
title: "Core concepts"
description: "Season IDs, game types, game IDs, team codes and IDs, and Stats API filters."
order: 3
---

## Seasons

A season ID is the start year followed by the end year: `20252026` is the 2025-26 season. [`/v1/season`](/docs/web-api/draft-and-seasons/seasons) lists them all.

A few endpoints take a 4-digit **year** instead. The playoff bracket and series metadata use the year the playoffs end (`2026` for 2025-26). The draft uses the draft year.

## Game types

| Value | Meaning |
| --- | --- |
| `1` | Preseason |
| `2` | Regular season |
| `3` | Playoffs |

NHL Edge data only exists for `2` and `3`, from 2021-22 on. [Skater leaders](/docs/nhl-edge/skaters/skater-landing) returns `seasonsWithEdgeStats`, the exact list of seasons that have Edge data.

## Game IDs

A game ID has 10 digits: `2025` `02` `0204`.

1. **Season start year:** `2025`
2. **Game type:** `02` (regular season)
3. **Game number:** `0204`. In the playoffs this encodes round, series and game, e.g. `0111` is round 1, series 1, game 1 (`2025030111`).

## Players

Player IDs are 7-digit numbers (`8478402`). Find them in [rosters](/docs/web-api/teams/roster), [box scores](/docs/web-api/games/boxscore), [leaders](/docs/web-api/players/skater-stats-leaders) or the Stats API [players search](/docs/stats-api/players/players).

## Team IDs

Most Web API endpoints take the **three-letter abbreviation**. NHL Edge team endpoints and the Stats API take the **numeric ID**. Current teams (2026-27):

| Team | Abbrev | ID | Conference | Division |
| --- | --- | --- | --- | --- |
| Anaheim Ducks | `ANA` | 24 | Western | Pacific |
| Boston Bruins | `BOS` | 6 | Eastern | Atlantic |
| Buffalo Sabres | `BUF` | 7 | Eastern | Atlantic |
| Calgary Flames | `CGY` | 20 | Western | Pacific |
| Carolina Hurricanes | `CAR` | 12 | Eastern | Metropolitan |
| Chicago Blackhawks | `CHI` | 16 | Western | Central |
| Colorado Avalanche | `COL` | 21 | Western | Central |
| Columbus Blue Jackets | `CBJ` | 29 | Eastern | Metropolitan |
| Dallas Stars | `DAL` | 25 | Western | Central |
| Detroit Red Wings | `DET` | 17 | Eastern | Atlantic |
| Edmonton Oilers | `EDM` | 22 | Western | Pacific |
| Florida Panthers | `FLA` | 13 | Eastern | Atlantic |
| Los Angeles Kings | `LAK` | 26 | Western | Pacific |
| Minnesota Wild | `MIN` | 30 | Western | Central |
| Montréal Canadiens | `MTL` | 8 | Eastern | Atlantic |
| Nashville Predators | `NSH` | 18 | Western | Central |
| New Jersey Devils | `NJD` | 1 | Eastern | Metropolitan |
| New York Islanders | `NYI` | 2 | Eastern | Metropolitan |
| New York Rangers | `NYR` | 3 | Eastern | Metropolitan |
| Ottawa Senators | `OTT` | 9 | Eastern | Atlantic |
| Philadelphia Flyers | `PHI` | 4 | Eastern | Metropolitan |
| Pittsburgh Penguins | `PIT` | 5 | Eastern | Metropolitan |
| San Jose Sharks | `SJS` | 28 | Western | Pacific |
| Seattle Kraken | `SEA` | 55 | Western | Pacific |
| St. Louis Blues | `STL` | 19 | Western | Central |
| Tampa Bay Lightning | `TBL` | 14 | Eastern | Atlantic |
| Toronto Maple Leafs | `TOR` | 10 | Eastern | Atlantic |
| Utah Mammoth | `UTA` | 68 | Western | Central |
| Vancouver Canucks | `VAN` | 23 | Western | Pacific |
| Vegas Golden Knights | `VGK` | 54 | Western | Pacific |
| Washington Capitals | `WSH` | 15 | Eastern | Metropolitan |
| Winnipeg Jets | `WPG` | 52 | Western | Central |

Historical teams (e.g. Arizona `ARI`, 53) are in the Stats API [teams](/docs/stats-api/teams/teams) list.

## cayenneExp filters

Stats API endpoints filter with `cayenneExp`, an expression language from Apache Cayenne.

- Compare with `=`, `!=`, `<`, `<=`, `>`, `>=`, and `like` (with `%` wildcards).
- Join conditions with `and` / `or`.
- Quote strings: `lastName like "%Hughes%"`.
- URL-encode the whole value. `curl -G --data-urlencode` does this for you.

```text
gameTypeId=2 and seasonId<=20252026 and seasonId>=20252026
currentTeamId=10
season=20252026 and gameType=2
```

> [!WARNING]
> Report endpoints (`/skater/{report}`, `/goalie/{report}`, `/team/{report}`) now reject a single `seasonId=X`. Give the season as a range, and include `isAggregate`, `isGame`, `start`, `limit` and a JSON `sort`. See [Skater stats report](/docs/stats-api/players/skater-stats).

## Units and localization

- NHL Edge values that have units come in both systems: `{"imperial": 22.98, "metric": 36.98}` (mph/km/h, miles/km).
- Percentiles are 0–1 (`0.9982` means 99.8th percentile).
- Localized strings are objects: read `.default`, and sometimes `.fr` and others exist.
