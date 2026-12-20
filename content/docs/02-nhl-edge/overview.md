---
title: "NHL Edge overview"
description: "Puck and player tracking data: skating speed and distance, shot speed, shot location and zone time, for teams, skaters and goalies."
order: 0
---

NHL Edge is the league's puck and player tracking system. Its numbers appear on [NHL.com/nhl-edge](https://www.nhl.com/nhl-edge/) and in broadcasts. All of it is served by the Web API under `https://api-web.nhle.com/v1/edge/`.

## What's tracked

| Metric | Teams | Skaters | Goalies |
| --- | :-: | :-: | :-: |
| Skating speed (max, bursts over 22 / 20–22 / 18–20 mph) | ✓ | ✓ | |
| Skating distance (total, per 60, best game / period) | ✓ | ✓ | |
| Shot speed (hardest, shots over 100 / 90–100 / 80–90 / 70–80 mph) | ✓ | ✓ | |
| Shot location (high-danger, mid-range, long-range) | ✓ | ✓ | ✓ |
| Zone time (offensive / neutral / defensive) | ✓ | ✓ | |
| 5v5 and overall save percentage, games above .900 | | | ✓ |

## How the endpoints are shaped

Every Edge endpoint comes in two forms:

```text
/v1/edge/{endpoint}/{filters…}/{season}/{game-type}
/v1/edge/{endpoint}/{filters…}/now
```

They fall into four kinds:

- **Landing** (`team-landing`, `skater-landing`, `goalie-landing`): the league leader for each headline stat. Start here.
- **Top 10** (`*-top-10`): a leaderboard. Path filters choose positions, strength and metric.
- **Detail** (`*-detail`, `*-details`, `skater-zone-time`): every number for one team or player, usually with league percentiles and last-10-games splits.
- **Comparison** (`*-comparison`): a combined data set for one team or player, meant for side-by-side views.

## Filter values

| Filter | Values |
| --- | --- |
| `positions` | `all`, `F`, `D`. Shot-location endpoints take `all`, `forwards`, `defense` |
| `strength` | `all`, `es`, `pp`, `pk` |
| distance `sort-by` | `total`, `per-60`, `max-game`, `max-period` |
| speed `sort-by` | `max`, `over-22`, `20-22`, `18-20` |
| shot speed `sort-by` | `max`, `over-100`, `90-100`, `80-90`, `70-80` |
| zone `sort-by` | `offensive`, `neutral`, `defensive` |
| shot location `sort-by` | `sog`, `goals`, `shooting-pctg` (goalies: `save-pctg`, `saves`, `shots-against`, `goals-against`) |
| shot location `category` | `all`, `high`, `mid`, `long` |

An invalid value returns `404`, not an empty result.

## IDs

Team endpoints take the **numeric team ID** (`10` for Toronto), not `TOR`. See [Core concepts](/docs/get-started/concepts#team-ids). Player endpoints take the player ID.
