# NHL API Reference

An unofficial, verified reference for the public NHL APIs, with **NHL Edge** puck and player tracking data front and center. It's built to be easy to read for people and for AI tools.

**Live site: [nhl-api-doc.vercel.app](https://nhl-api-doc.vercel.app)** · Version 1.0, December 2026

> **Fork and extension of [Zmalski/NHL-API-Reference](https://github.com/Zmalski/NHL-API-Reference)** (MIT). Upstream's README was last updated on 2025-11-07. This project re-checked every endpoint against the live API on 2026-12-20, filled in NHL Edge parameters upstream had marked unknown, fixed stale paths and examples, and turned the single README into a searchable docs site. See [`content/docs/01-get-started/changes-from-upstream.md`](content/docs/01-get-started/changes-from-upstream.md).

## What's here

- **113 pages**: 5 guides, 3 section overviews, an ID lookup, and 104 endpoint pages across the Web API (`api-web.nhle.com`), the Stats API (`api.nhle.com/stats/rest`) and NHL Edge
- **Endpoint pages** with path/query parameter tables, allowed values, copyable cURL/JavaScript/Python, a trimmed live sample response, and a **Try it** panel
- **[ID lookup](content/docs/01-id-lookup.md)**: find any team's or player's ID by name
- **For AI tools**: `/llms.txt`, `/llms-full.txt`, a `.md` version of every page (`/docs/<page>.md`), and a *Copy page* button
- Search (`⌘K`), dark mode, and a mobile layout

## Editing content

All content is Markdown in [`content/`](content). The site is a set of Next.js templates that render those files.

```
content/home.md          ← homepage hero: title, description, eyebrow (frontmatter) and intro text (body)
content/docs/
  01-get-started/        ← folder = sidebar group and homepage card (NN- prefix sets order, dropped from URLs)
    _group.md            ← group title, icon, card description, `featured: true` for the highlighted card
    introduction.md      ← a guide page
  01-id-lookup.md        ← a file here is a category that is itself a page (its `teams` list feeds the ID lookup)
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
status: "working"          # working | partial | unavailable (set by `yarn verify --write`)
verified: "2026-12-20"
upstreamChanges:
  - "Filled in the `sort-by` values upstream marked TODO."
---
```

Callouts use GitHub syntax (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`).

## Development

Requires Node 26 LTS ("Lithium"). `.nvmrc` is `lts/lithium`, so `nvm install` / `nvm use` always picks the newest 26.x patch with its security fixes; `engines` is `26.x`, which Vercel also follows.

Packages are managed with Yarn 4. The exact version is committed in `.yarn/releases`, so any installed `yarn` command runs it. Node 26 doesn't include Yarn or Corepack; if `yarn` isn't found, run `npm install -g yarn` once.

```bash
nvm use
yarn install
yarn dev             # http://localhost:3000
yarn build           # production build (prerenders every page)
yarn test            # everything below must pass: typecheck, lint, CSS lint, e2e
yarn verify          # call every endpoint example against the live API
```

`yarn verify --write` also updates each page's `status` and `verified` date.

### Making changes

`main` is protected: nothing can be pushed to it directly, by anyone. Every change goes through a pull request, which can only be merged once the **Lint, typecheck and e2e** check passes. No approving review is needed.

```bash
git switch -c my-change
yarn test                         # same checks as CI, before you push
git push -u origin my-change
gh pr create
```

If an e2e test fails in CI, the run keeps the Playwright report as a download for 14 days. The rule is a repository ruleset (**Settings → Rules → Rulesets**) that looks for the check by name, so if you rename the job in `ci.yml`, update the ruleset too.

### Required checks

`yarn test` runs these in order and stops at the first failure. CI (`.github/workflows/ci.yml`) runs the same steps on every pull request, and again on `main` after a merge.

| Command | What it checks |
| --- | --- |
| `yarn typecheck` | TypeScript, with Next.js route types |
| `yarn lint` | ESLint, warnings count as failures: ESLint and typescript-eslint recommended (type-aware), `eslint-config-next` (Core Web Vitals, React Hooks v7 with the React Compiler rules, jsx-a11y), unicorn's modern-ECMAScript rules, Tailwind v4 class checks (unknown, conflicting, deprecated or non-canonical classes, class order) and Playwright rules for `e2e/` |
| `yarn lint:css` | Stylelint standard config with Tailwind v4 directives allowed and v3 syntax (`@tailwind`, `@config`, `theme()`) rejected |
| `yarn test:e2e` | The Playwright suite below |

`yarn check` runs the first three without the browser tests. `yarn lint:fix` applies the automatic fixes (class order, canonical classes, modern syntax, CSS formatting).

Custom CSS goes in `src/app/globals.css`: reusable single-purpose classes as `@utility`, styles for rendered Markdown under `@layer components`. The Tailwind lint knows both, so an unknown class name in a component is an error.

### End-to-end tests

Playwright tests in `e2e/` check the production build. Run them after adding a feature or a page.

```bash
yarn playwright install chromium  # once
yarn test:e2e                     # builds, serves on :3200, runs everything
yarn test:e2e:ui                  # same, in Playwright's UI mode
E2E_BASE_URL=http://localhost:3000 yarn test:e2e   # test a server that's already running
```

The page list comes straight from `content/docs`, so a new `.md` file is tested with no test changes. For every page, the tests check that:

- it returns 200 and shows its title, with no console errors, hydration errors or failed requests
- it doesn't scroll sideways, on desktop and on a phone
- the sidebar marks it as current, and every `#anchor` on it points at a real heading
- on endpoint pages, the Try-it panel renders and sends a request (to a stubbed proxy: the tests never call the live NHL API)
- its `.md` export, `llms.txt` and `llms-full.txt` include it
- no site-relative link anywhere on the site leads to a missing page or section

Feature tests cover redirects, the not-found page, Previous/Next, search (⌘K), the theme toggle, the "On this page" highlight, Copy page, playground tabs, the rate-limit message, proxy input checks, the ID lookup, and a phone-sized layout. The run replaces `.next`, so restart any `yarn start` server afterwards.

### Rate limit (Vercel)

The Try-it proxy is meant to allow 20 requests a minute per IP address. A Vercel Firewall rule enforces this, not the code, so it only applies once the rule is published on the deployed project (local servers have no limit). In the Vercel project, open **Firewall → Configure → New Rule**:

| Field | Value |
| --- | --- |
| If | Request Path, starts with, `/api/nhl/` |
| Then | Rate Limit, Fixed Window |
| Time window | 60s |
| Request limit | 20 |
| Key | IP |
| Action | Too Many Requests (429) |

Save the rule, then **Review Changes → Publish**. The Try-it panel already shows a "Too many requests" message when the rule blocks someone, and the note under its button states the limit, so update `src/components/playground.tsx` if you change the number. The free plan includes one rate-limit rule per project. Counts are kept per Vercel region, so the limit is approximate.

### Stack

- Next.js 16 (App Router, Turbopack, Cache Components, React Compiler), React 19.3, Tailwind CSS 4
- Markdown: `gray-matter` + `unified`/`remark`/`rehype`, with Shiki highlighting via `rehype-pretty-code`
- `src/app/api/nhl/[api]/[...path]` is a same-origin proxy for the Try-it panel (the NHL APIs send no CORS headers). It only reaches the two NHL hosts and caches responses for a few minutes.
- `src/app/api/lookup/players` serves the player list for the ID lookup. It comes from the undocumented search service behind NHL.com, in one call that is cached for hours.

## Deploy

The live site runs on Vercel at [nhl-api-doc.vercel.app](https://nhl-api-doc.vercel.app). It needs no extra configuration apart from the [rate-limit rule](#rate-limit-vercel). Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain, so `llms.txt` links use it. Otherwise the Vercel production URL is used.

## Disclaimer

These APIs are unofficial and undocumented, and can change without notice. NHL and NHL Edge are trademarks of the National Hockey League. This project isn't affiliated with or endorsed by the NHL.

## License

MIT. See [LICENSE](LICENSE), which keeps the upstream copyright notice.
