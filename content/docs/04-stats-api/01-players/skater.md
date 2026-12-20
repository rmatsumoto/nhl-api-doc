---
title: "Skater list"
description: "The raw skater table."
api: "stats"
method: "GET"
order: 86
endpoints:
  - label: "Skaters"
    path: "/{lang}/skater"
    example: "/en/skater"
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
> Did not return JSON when checked on 2026-12-20: `/{lang}/skater` → 404.
