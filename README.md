# NHL API Reference

An unofficial, verified reference for the public NHL APIs, with **NHL Edge** puck and player tracking data front and center. It's built to be easy to read for people and for AI tools.

> **Fork and extension of [Zmalski/NHL-API-Reference](https://github.com/Zmalski/NHL-API-Reference)** (MIT). Upstream's README was last updated on 2025-11-07. This project re-checked every endpoint against the live API on 2026-12-20, filled in NHL Edge parameters upstream had marked unknown, fixed stale paths and examples, and turned the single README into a searchable docs site. See [`content/docs/01-get-started/changes-from-upstream.md`](content/docs/01-get-started/changes-from-upstream.md).

## What's here

- **112 pages**: 5 guides, 3 section overviews, and 104 endpoint pages across the Web API (`api-web.nhle.com`), the Stats API (`api.nhle.com/stats/rest`) and NHL Edge
- **Endpoint pages** with path/query parameter tables, allowed values, copyable cURL/JavaScript/Python, a trimmed live sample response, and a **Try it** panel
- **For AI tools**: `/llms.txt`, `/llms-full.txt`, a `.md` version of every page (`/docs/<page>.md`), and a *Copy page* button
- Search (`⌘K`), dark mode, and a mobile layout

## Editing content

All content is Markdown in [`content/docs/`](content/docs). The site is a set of Next.js templates that render those files.

```
content/docs/
  01-get-started/        ← folder = sidebar group (NN- prefix sets order, dropped from URLs)
    _group.md            ← group title and icon
    introduction.md      ← a guide page
  02-nhl-edge/
    01-teams/            ← subgroup
      team-detail.md     ← an endpoint page
```

An endpoint page keeps its API details in YAML frontmatter, and the page body holds notes and the sample response:

```yaml
---
title: "Skater speed: top 10"
description: "The 10 fastest skaters by top speed or count of speed bursts."
api: "web"                 # web | stats
method: "GET"
order: 18                  # position within the subgroup
endpoints:                 # one entry per path form
  - label: "By season"
    path: "/v1/edge/skater-speed-top-10/{positions}/{sort-by}/{season}/{game-type}"
    example: "/v1/edge/skater-speed-top-10/all/max/20252026/2"
params:
  - name: "sort-by"
    in: "path"             # path | query
    type: "string"
    required: true
    description: "Ranking metric."
    example: "max"
    enum:
      - value: "max"
        label: "Max skating speed"
status: "working"          # working | partial | unavailable (set by `npm run verify -- --write`)
verified: "2026-12-20"
upstreamChanges:
  - "Filled in the `sort-by` values upstream marked TODO."
---
```

Callouts use GitHub syntax (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`).

## Development

Requires Node 26 LTS ("Lithium"). `.nvmrc` is `lts/lithium`, so `nvm install` / `nvm use` always picks the newest 26.x patch with its security fixes; `engines` is `26.x`, which Vercel also follows.

```bash
nvm use
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (prerenders every page)
npm run typecheck
npm run lint
npm run verify       # call every endpoint example against the live API
```

`npm run verify -- --write` also updates each page's `status` and `verified` date.

### Stack

- Next.js 16 (App Router, Turbopack, Cache Components, React Compiler), React 19.3, Tailwind CSS 4
- Markdown: `gray-matter` + `unified`/`remark`/`rehype`, with Shiki highlighting via `rehype-pretty-code`
- `src/app/api/nhl/[api]/[...path]` is a same-origin proxy for the Try-it panel (the NHL APIs send no CORS headers). It only reaches the two NHL hosts and caches responses for a few minutes.

## Deploy

Deploys to Vercel without extra configuration. Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain, so `llms.txt` links use it. Otherwise the Vercel production URL is used.

## Disclaimer

These APIs are unofficial and undocumented, and can change without notice. NHL and NHL Edge are trademarks of the National Hockey League. This project isn't affiliated with or endorsed by the NHL.

## License

MIT. See [LICENSE](LICENSE), which keeps the upstream copyright notice.
