---
title: "Changes from upstream"
description: "What differs from Zmalski/NHL-API-Reference, and the status of every endpoint as of the last check."
order: 5
generated: "changes"
---

This reference started from [Zmalski/NHL-API-Reference](https://github.com/Zmalski/NHL-API-Reference) at commit `20d3f0e` (2025-11-07). Its README, open pull requests #76, #77 and #84, and its open issues were all checked against the live API on 2026-12-20.

## Summary

- **Edge parameters documented.** Most NHL Edge `top-10` endpoints had `sort-by` or `category` values marked TODO. All are now filled in and tested. Two open upstream PRs disagree on the shot-location parameter order. The working order is `{positions}/{sort-by}/{category}`, and those endpoints take `forwards`/`defense` rather than `F`/`D`.
- **Stats API reports changed.** `/skater/{report}`, `/goalie/{report}` and `/team/{report}` now return `400` unless you send `isAggregate`, `isGame`, `start`, `limit`, a JSON `sort`, and a season range. Leaders endpoints need a single-season `cayenneExp`.
- **Merged duplicates.** Upstream listed many `now` endpoints separately (e.g. *Get Standings* and *Get Standings by Date*). Each is now one page with both forms.
- **Removed endpoints flagged.** Endpoints that now return `404` are kept, with a warning, so you don't spend time on them.
- **WADL links removed.** Upstream's `application.wadl` links now return `404`.

The list below is built from each page's frontmatter.
