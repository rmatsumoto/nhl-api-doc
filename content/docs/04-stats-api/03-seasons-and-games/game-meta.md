---
title: "Game metadata"
description: "Lookup values for the game table: game types, states and periods."
api: "stats"
method: "GET"
order: 97
endpoints:
  - label: "Game meta"
    path: "/{lang}/game/meta"
    example: "/en/game/meta"
params:
  - name: "lang"
    in: "path"
    type: "string"
    required: true
    description: "Language code for localized text."
    example: "en"
    enum:
      - value: "en"
        label: "English"
      - value: "fr"
        label: "French"
status: "unavailable"
verified: "2026-12-20"
upstreamChanges: []
---

> [!WARNING]
> Did not return JSON when checked on 2026-12-20: `/{lang}/game/meta` → 404.
