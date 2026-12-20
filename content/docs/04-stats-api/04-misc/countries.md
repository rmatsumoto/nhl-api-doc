---
title: "Countries"
description: "Countries with NHL players, with codes and flags."
api: "stats"
method: "GET"
order: 101
endpoints:
  - label: "Countries"
    path: "/{lang}/country"
    example: "/en/country"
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
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /en/country` on 2026-12-20 (full response: 13 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "data": [
    {
      "id": "RUS",
      "country3Code": "RUS",
      "countryCode": "RU",
      "countryName": "Russia",
      "hasPlayerStats": 1,
      "imageUrl": "/images/country/48/RUS.png",
      "iocCode": "RUS",
      "isActive": 1,
      "nationalityName": "Russian",
      "olympicUrl": "/ice/page.htm?id=60513",
      "thumbnailUrl": "/images/country/16/RUS.png"
    }
  ],
  "total": 50
}
```
