# THE WATCH — JSON feeds

Machine-readable feeds for THE WATCH, the Offline Theory cybersecurity
intelligence feed. Both files are rebuilt hourly by
`.github/workflows/watch-update.yml`, which runs `scripts/build-watch.mjs`.

## Endpoints

- `GET /watch/advisories.json` — the full advisory feed.
- `GET /watch/daily-signal.json` — the Daily Signal briefing for today.

## advisories.json

```json
{
  "feed": "offline-theory-watch",
  "version": "1.0.0",
  "generatedAt": "2026-12-08T21:00:00.000Z",
  "catalogVersion": "2026.12.08",
  "catalogDateReleased": "2026-12-08T17:37:16.9325Z",
  "source": "CISA Known Exploited Vulnerabilities (KEV) catalog. ...",
  "counts": { "total": 1815, "withCvss": 60, "knownRansomware": 363, "dueSoon": 4 },
  "advisories": [ { ... } ]
}
```

Each advisory:

| Field | Type | Notes |
| --- | --- | --- |
| `cveId` | string | CVE identifier, the dedup key. |
| `vendor` | string \| null | Vendor or project, from KEV. |
| `product` | string \| null | Affected product, from KEV. |
| `vulnerabilityName` | string \| null | KEV vulnerability name. |
| `description` | string \| null | Short description, from KEV. |
| `requiredAction` | string \| null | The fix or required action, KEV wording. |
| `dueDate` | string \| null | KEV remediation due date (YYYY-MM-DD). |
| `dateAdded` | string \| null | Date added to the KEV catalog (YYYY-MM-DD). |
| `knownRansomwareCampaignUse` | boolean | KEV ransomware flag. |
| `forensicTriage` | boolean | KEV forensic triage flag. |
| `cwes` | string[] | CWE identifiers, if the source lists any. |
| `notes` | string \| null | Raw KEV notes, including source URLs. |
| `sourceUrls` | string[] | Every URL found in the notes. |
| `vendorSourceUrl` | string \| null | First non-CISA URL from the notes (usually the vendor advisory). |
| `nvdUrl` | string | `https://nvd.nist.gov/vuln/detail/<CVE>`. |
| `cisaCatalogUrl` | string | The KEV catalog page. |
| `exploitationStatus` | string | Always `known-exploited`: membership in the KEV catalog means CISA has confirmed exploitation. |
| `cvss` | object \| null | `{ version, baseScore, baseSeverity, vectorString, source }` from NVD. `null` means not yet enriched, never estimated. |
| `affectedVersions` | string[] \| null | From NVD when enriched, else `null`. |
| `firstSeen` | string | First date this feed carried the advisory (YYYY-MM-DD). |
| `lastUpdated` | string | Last date the source data for this advisory changed (YYYY-MM-DD). |
| `revision` | number | Bumps by 1 each time the source data changes. |

## daily-signal.json

```json
{
  "feed": "offline-theory-daily-signal",
  "version": "1.0.0",
  "date": "2026-12-08",
  "generatedAt": "2026-12-08T21:00:00.000Z",
  "source": "CISA Known Exploited Vulnerabilities catalog, enriched with NVD CVSS data where available.",
  "summary": { "newToday": 2, "updatedToday": 0, "dueSoon": 4, "urgent": 6, "totalTracked": 1815 },
  "newToday": [ { advisory brief } ],
  "updatedToday": [ { advisory brief } ],
  "dueSoon": [ { advisory brief } ],
  "urgent": [ { advisory brief } ],
  "actionsToday": [ { "cveId": "...", "vendor": "...", "product": "...", "dueDate": "...", "requiredAction": "...", "nvdUrl": "...", "vendorSourceUrl": "..." } ]
}
```

"Urgent" means the fix is due within 7 days, the CVE is linked to a known
ransomware campaign, or the CVSS base score is 9.0 or higher. "Today" is a
rolling 24-hour window on `dateAdded` / `lastUpdated`.

## Integrity rules

- Real data only. Every field comes from CISA KEV or NVD. A field the
  sources do not provide is `null` or an honest "not stated" note, never
  invented.
- Deduplication is by `cveId`. Revisions are tracked with `firstSeen`,
  `lastUpdated`, and `revision`.
- Consumers should poll at most hourly and use `generatedAt` to decide
  whether the feed is fresh. Data older than 25 hours should be treated
  as stale.
