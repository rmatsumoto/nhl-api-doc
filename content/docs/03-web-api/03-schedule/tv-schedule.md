---
title: "NHL Network TV schedule"
description: "NHL Network's broadcast schedule for a day."
api: "web"
method: "GET"
order: 55
endpoints:
  - label: "By date"
    path: "/v1/network/tv-schedule/{date}"
    example: "/v1/network/tv-schedule/2026-01-15"
  - label: "Current"
    path: "/v1/network/tv-schedule/now"
    example: "/v1/network/tv-schedule/now"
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

Trimmed sample from `GET /v1/network/tv-schedule/2026-01-15` on 2026-12-20 (full response: 8 KB). Arrays are cut to their first item; `…` marks nesting that was cut.

```json
{
  "date": "2026-01-15",
  "startDate": "2026-01-01",
  "endDate": "2027-01-03",
  "broadcasts": [
    {
      "startTime": "2026-01-15T00:00:00",
      "endTime": "2026-01-15T00:30:00",
      "durationSeconds": 1800,
      "title": "On The Fly",
      "description": "On The Fly",
      "houseNumber": "HOTF26R011426ACC",
      "broadcastType": "HD",
      "broadcastStatus": "",
      "broadcastImageUrl": "onthefly.png"
    }
  ]
}
```
