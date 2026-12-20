---
title: "Use with AI tools"
description: "Feed this reference to Claude, Cursor or any LLM: llms.txt, full-text export and per-page Markdown."
order: 4
---

This site is built so AI tools can read it as easily as people can.

| URL | What it is |
| --- | --- |
| [`/llms.txt`](/llms.txt) | An index of every page with a one-line summary and a link to its Markdown, per the [llms.txt](https://llmstxt.org) convention |
| [`/llms-full.txt`](/llms-full.txt) | The whole reference as one Markdown file, ready to paste into a context window |
| `/docs/<page>.md` | Any page as Markdown, e.g. [`/docs/nhl-edge/skaters/skater-detail.md`](/docs/nhl-edge/skaters/skater-detail.md) |

Each page also has a **Copy page** button that copies its Markdown.

## What the Markdown contains

Each endpoint page's Markdown has:

- the method and every path form (season and `now`)
- a parameter table with types, whether each is required, allowed values and examples
- a ready-to-run `curl` command
- the date it was last checked and whether it worked
- a trimmed sample response, so the model knows the field names

## Example prompt

```text
Using the NHL API reference at https://<this-site>/llms-full.txt,
write a TypeScript function that returns the 5 fastest skaters
this season with their max speed in km/h.
```

## Source files

Every page is a Markdown file under [`content/docs/`](https://github.com/rmatsumoto/nhl-api-doc/tree/main/content/docs) in the repository. Endpoint metadata (paths, parameters, status) lives in YAML frontmatter, so tools can also parse the repository directly.
