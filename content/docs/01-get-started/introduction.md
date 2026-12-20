---
title: "Introduction"
description: "An unofficial, verified reference for the public NHL APIs, with NHL Edge puck and player tracking data front and center."
order: 1
---

The NHL serves its website and apps from two public JSON APIs. Neither is documented by the league. This site documents both, endpoint by endpoint, with live examples you can run from the page.

| API | Base URL | What it has |
| --- | --- | --- |
| **Web API** | `https://api-web.nhle.com` | Schedules, scores, standings, rosters, player pages, game feeds, playoffs, draft, and **NHL Edge** tracking data |
| **Stats API** | `https://api.nhle.com/stats/rest` | The tables behind NHL.com/stats: filterable skater, goalie and team reports, plus reference data |

## Where to start

- New to the APIs? Read [Quickstart](/docs/get-started/quickstart), then [Core concepts](/docs/get-started/concepts) for IDs, seasons and game types.
- After skating speed, shot speed or zone time? Go to [NHL Edge](/docs/nhl-edge/overview).
- Using an AI assistant? See [Use with AI tools](/docs/get-started/ai-tools). Every page is also available as Markdown.

## Credit: built on Zmalski/NHL-API-Reference

> [!IMPORTANT]
> This project is a fork and extension of **[Zmalski/NHL-API-Reference](https://github.com/Zmalski/NHL-API-Reference)** (MIT License), the community's long-running reference for these APIs. Its README was last updated on **2025-11-07**.

Here's what this version adds:

- **Re-verified on 2026-12-20.** Every example on this site was called against the live API, and each page shows the result.
- **Filled-in NHL Edge parameters.** Upstream marked many `sort-by` and `category` values as unknown. They're now documented and tested.
- **Fixed stale entries.** Some paths and examples were wrong or have stopped working, for example the Stats API's report endpoints now require extra parameters. See [Changes from upstream](/docs/get-started/changes-from-upstream).
- **A page per endpoint**, with parameter tables, copyable requests, a trimmed sample response and a **Try it** panel.
- **Machine-readable output** for AI tools: [`/llms.txt`](/llms.txt), [`/llms-full.txt`](/llms-full.txt), and a `.md` version of every page.

## Disclaimer

These APIs are unofficial and undocumented. The NHL can change or remove them without notice, and `api-web.nhle.com` is rate-limited. NHL and NHL Edge are trademarks of the National Hockey League. This project isn't affiliated with or endorsed by the NHL.
