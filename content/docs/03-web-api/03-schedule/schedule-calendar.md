---
title: "Schedule calendar"
description: "Which teams play on which days around a date. Useful for building a calendar view."
api: "web"
method: "GET"
order: 54
endpoints:
  - label: "By date"
    path: "/v1/schedule-calendar/{date}"
    example: "/v1/schedule-calendar/2026-01-15"
  - label: "Current"
    path: "/v1/schedule-calendar/now"
    example: "/v1/schedule-calendar/now"
params:
  - name: "date"
    in: "path"
    type: "string"
    required: true
    description: "Date as `YYYY-MM-DD`."
    example: "2026-01-15"
status: "working"
verified: "2026-12-20"
upstreamChanges:
  - "Merged now and by-date entries."
---

## Response

Trimmed sample from `GET /v1/schedule-calendar/2026-01-15` on 2026-12-20 (full response: 13 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "endDate": "2026-01-21",
  "nextStartDate": "2026-01-22",
  "previousStartDate": "2026-01-08",
  "startDate": "2026-01-15",
  "teams": [
    {
      "id": 1,
      "seasonId": 20252026,
      "commonName": {
        "default": "Devils"
      },
      "abbrev": "NJD",
      "name": {
        "default": "New Jersey Devils",
        "fr": "Devils du New Jersey"
      },
      "placeNameWithPreposition": {
        "default": "New Jersey",
        "fr": "du New Jersey"
      },
      "placeName": {
        "default": "New Jersey"
      },
      "logo": "https://assets.nhle.com/logos/nhl/svg/NJD_light.svg",
      "darkLogo": "https://assets.nhle.com/logos/nhl/svg/NJD_dark.svg",
      "french": false
    }
  ]
}
```
