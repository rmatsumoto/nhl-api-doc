---
title: "Postal code lookup"
description: "Region info for a postal or ZIP code (used for broadcast regions)."
api: "web"
method: "GET"
order: 79
endpoints:
  - label: "Postal lookup"
    path: "/v1/postal-lookup/{postal-code}"
    example: "/v1/postal-lookup/90210"
params:
  - name: "postal-code"
    in: "path"
    type: "string"
    required: true
    description: "Postal or ZIP code."
    example: "90210"
status: "working"
verified: "2026-12-20"
upstreamChanges: []
---

## Response

Trimmed sample from `GET /v1/postal-lookup/90210` on 2026-12-20 (full response: 390 bytes). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
[
  {
    "stateProvince": "CA",
    "networkType": "50 MHT",
    "county": "Los Angeles",
    "teamName": {
      "default": "Anaheim Ducks",
      "fr": "Ducks d'Anaheim"
    },
    "postalCode": "90210",
    "country": "US",
    "city": "Beverly Hills"
  }
]
```
