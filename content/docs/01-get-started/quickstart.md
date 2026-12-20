---
title: "Quickstart"
description: "Make your first requests to the NHL Web API and Stats API."
order: 2
---

No API key or sign-up is needed. Every endpoint is a plain `GET` that returns JSON.

## 1. Get today's scores

```bash
curl -L "https://api-web.nhle.com/v1/score/now"
```

> [!TIP]
> Endpoints ending in `/now` (or `/current`) answer with a `307` redirect to a dated URL, for example `/v1/standings/now` → `/v1/standings/2026-12-20`. Use `curl -L`, or a client that follows redirects. `fetch` does by default.

## 2. Look up a player

Player IDs come from rosters, box scores and leader lists. Connor McDavid is `8478402`:

```bash
curl "https://api-web.nhle.com/v1/player/8478402/landing"
```

## 3. Get NHL Edge tracking data

McDavid's skating speed bursts for the 2025-26 regular season:

```bash
curl "https://api-web.nhle.com/v1/edge/skater-skating-speed-detail/8478402/20252026/2"
```

## 4. Query a Stats API report

Report endpoints take a filter and require paging and sort parameters:

```bash
curl -G "https://api.nhle.com/stats/rest/en/skater/summary" \
  --data-urlencode "cayenneExp=gameTypeId=2 and seasonId<=20252026 and seasonId>=20252026" \
  --data-urlencode 'sort=[{"property":"points","direction":"DESC"},{"property":"playerId","direction":"ASC"}]' \
  -d isAggregate=false -d isGame=false -d start=0 -d limit=10
```

## From code

```ts
const res = await fetch("https://api-web.nhle.com/v1/standings/now");
if (!res.ok) throw new Error(`NHL API ${res.status}`);
const { standings } = await res.json();
console.log(standings[0].teamName.default);
```

```python
import requests

r = requests.get("https://api-web.nhle.com/v1/standings/now", timeout=10)
r.raise_for_status()
print(r.json()["standings"][0]["teamName"]["default"])
```

## Things to know

- **Browsers are blocked by CORS.** These APIs don't send `Access-Control-Allow-Origin`, so call them from a server. This site's **Try it** panel goes through a small server-side proxy for that reason.
- **Rate limits.** Since late October 2025, `api-web.nhle.com` sits behind Cloudflare and returns `429` when called too fast. No limits are published. Pausing about 0.5 s between calls, and caching responses, has worked for the community.
- **Localized text.** Names often come as objects like `{"default": "Maple Leafs", "fr": "Maple Leafs"}`. Read `.default`.
