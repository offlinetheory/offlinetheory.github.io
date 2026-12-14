# Offline Theory status API

Backend for the "Is it down?" pages at /status on offlinetheory.github.io.
A separate Vercel project (`offline-theory-status-api`), deployed from this folder only.
The GitHub Pages site does not build or deploy anything in here.

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | /api/services | Every tracked service: official level, last-hour report count, verdict |
| GET | /api/status?service=slug | One service: official status, components, incidents, report counts, 12-hour series, verdict |
| POST | /api/report | `{service, category}` — one "I have a problem too" report |
| GET | /api/comments?service=slug | Latest visible comments |
| POST | /api/comments | `{service, name?, text}` — add a comment |
| POST | /api/flag | `{service, id}` — flag a comment (hidden after 3 flags from different networks) |
| GET | /api/health | Configuration check (no secrets) |
| POST | /api/admin | Maintenance with `Authorization: Bearer $ADMIN_TOKEN` (delete a comment, purge a service) |

## Data and privacy

- Reports are counters only: per-minute (kept 2 h), per-15-minute (26 h) and per-hour (8 days) buckets per service, plus problem-type counts per 15 minutes (2 h). No per-person record.
- Comments: id, optional display name, text, time. Nothing else. The latest 200 per service are kept.
- Rate limits use a salted SHA-256 of the IP address, rotated daily, stored only as short-lived limit keys. Raw IPs are never stored or logged.
- CORS allows https://offlinetheory.github.io and localhost only (override with `ALLOWED_ORIGINS`). Writes from other origins get 403.

## Verdict

Down / Problems come only from the provider's official status. Reader reports can add a separate
"users report problems" state when the last hour has at least 10 reports and at least 3x the normal hourly
rate, and only after 24 hours of collection. Until then the page says there is not enough data.

## Environment variables (set in Vercel, never in the repo)

- `KV_REST_API_URL`, `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `_TOKEN`): added automatically when an Upstash Redis store from the Vercel Marketplace is connected to the project. Without them, official status still works and reports/comments return 503.
- `IP_SALT`: random secret for hashing IPs.
- `ADMIN_TOKEN`: random secret for /api/admin.
- Optional: `ALLOWED_ORIGINS`, `MIN_REPORTS`, `SPIKE_RATIO`, `FLAG_LIMIT`.

## Local development

```
STORE=memory IP_SALT=dev node dev-server.mjs   # http://localhost:8787
npm test
```
