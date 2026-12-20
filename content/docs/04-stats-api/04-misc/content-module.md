---
title: "Content module"
description: "Editorial content blocks used on the stats site."
api: "stats"
method: "GET"
order: 103
endpoints:
  - label: "Content module"
    path: "/{lang}/content/module/{template-key}"
    example: "/en/content/module/overview"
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
  - name: "template-key"
    in: "path"
    type: "string"
    required: true
    description: "Template key, e.g. `overview`."
    example: "overview"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/content/module/overview` on 2026-12-20 (full response: 21 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [],
  "total": 0
}
```
