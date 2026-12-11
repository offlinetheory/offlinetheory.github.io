# THE WATCH — JSON feeds

Machine-readable feeds for THE WATCH, the Offline Theory cybersecurity
intelligence feed. All three files are rebuilt hourly by
`.github/workflows/watch-update.yml`, which runs `scripts/build-watch.mjs`.

## Endpoints

- `GET /watch/advisories.json` — the full advisory feed.
- `GET /watch/advisories-lite.json` — a slim index of the same advisories (same order, about 1/6 of the size), used by The Watch page so it opens fast on phones. It keeps only `cveId`, `vendor`, `product`, `vulnerabilityName`, `dueDate`, `dateAdded`, `knownRansomwareCampaignUse` and `cvss` (`baseScore`, `baseSeverity`), plus the same `generatedAt`, `catalogVersion`, `catalogDateReleased` and `counts` header. It is always derived from `advisories.json` (`scripts/watch-lite.mjs`), so the two cannot disagree. Use `advisories.json` for descriptions, required actions, notes and sources.
- `GET /watch/daily-signal.json` — the Daily Signal briefing for today.

## advisories.json

```json
{
  "feed": "offline-theory-watch",
  "version": "1.0.0",
  "generatedAt": "2026-12-08T21:00:00.000Z",
  "catalogVersion": "2026.12.08",
  "catalogDateReleased": "2026-12-08T17:37:16.9325Z",
  "source": "CISA Known Exploited Vulnerabilities (KEV) catalog, plus curated vendor advisories for critical or exploited vulnerabilities not yet in KEV. ...",
  "counts": { "total": 1815, "withCvss": 60, "knownRansomware": 363, "dueSoon": 4, "curated": 1 },
  "advisories": [ { ... } ]
}
```

Each advisory:

| Field | Type | Notes |
| --- | --- | --- |
| `cveId` | string | CVE identifier, the dedup key. |
| `vendor` | string \| null | Vendor or project, from KEV or the curated vendor advisory. |
| `product` | string \| null | Affected product, from KEV or the curated vendor advisory. |
| `vulnerabilityName` | string \| null | KEV vulnerability name, or the vendor advisory title for curated entries. |
| `description` | string \| null | Short description, from KEV or the curated vendor advisory. |
| `requiredAction` | string \| null | The fix or required action, KEV wording or the vendor advisory for curated entries. |
| `dueDate` | string \| null | KEV remediation due date (YYYY-MM-DD). Curated entries have no KEV due date, so this is `null` unless the vendor states one. |
| `dateAdded` | string \| null | Date added to the KEV catalog (YYYY-MM-DD), or the vendor advisory publication date for curated entries. |
| `knownRansomwareCampaignUse` | boolean | KEV ransomware flag; `false` for curated entries unless the vendor confirms ransomware use. |
| `forensicTriage` | boolean | KEV forensic triage flag; `false` for curated entries. |
| `cwes` | string[] | CWE identifiers, if the source lists any. |
| `notes` | string \| null | Raw KEV notes, including source URLs, or the curator's notes for curated entries (including the vendor's exploitation statement and patch-risk notes). |
| `sourceUrls` | string[] | Every URL found in the notes (KEV), or the advisory URLs listed in the curated entry. |
| `vendorSourceUrl` | string \| null | First non-CISA URL from the notes (usually the vendor advisory) for KEV entries; the vendor advisory URL for curated entries. |
| `nvdUrl` | string | `https://nvd.nist.gov/vuln/detail/<CVE>`. |
| `cisaCatalogUrl` | string \| null | `https://www.cisa.gov/known-exploited-vulnerabilities-catalog` for KEV members; `null` for curated entries, which are not in the catalog. |
| `exploitationStatus` | string | `known-exploited`: the CVE is in the CISA KEV catalog, which means CISA has confirmed exploitation. `exploited-reported`: the vendor has confirmed exploit attempts, but the CVE is not in KEV yet. `known-exploited` is never used for a curated entry. |
| `deploymentRisks` | string[] \| null | What applying the fix or workaround may disrupt, taken only from the vendor advisory (for example, a required reboot or an authentication change). `null` when the source states no deployment risks. KEV entries carry this only if the CVE was curated first and later entered KEV. |
| `cvss` | object \| null | `{ version, baseScore, baseSeverity, vectorString, source }` from NVD. `null` means not yet enriched, never estimated. The `source` is the NVD metric source; for CVSS 4.0 records it is usually the vendor PSIRT, not NVD itself. |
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
  "source": "CISA Known Exploited Vulnerabilities catalog and curated vendor advisories, enriched with NVD CVSS data where available.",
  "summary": { "newToday": 2, "updatedToday": 0, "dueSoon": 4, "urgent": 6, "totalTracked": 1815 },
  "newToday": [ { advisory brief } ],
  "updatedToday": [ { advisory brief } ],
  "dueSoon": [ { advisory brief } ],
  "urgent": [ { advisory brief } ],
  "actionsToday": [ { "cveId": "...", "vendor": "...", "product": "...", "dueDate": "...", "requiredAction": "...", "nvdUrl": "...", "vendorSourceUrl": "..." } ]
}
```

Each advisory brief carries a subset of the advisory fields (`cveId`,
`vendor`, `product`, `vulnerabilityName`, `cvss`, `dueDate`, `dateAdded`,
`knownRansomwareCampaignUse`, `exploitationStatus`, `requiredAction`,
`nvdUrl`, `vendorSourceUrl`).

"Urgent" means the fix is due within 7 days, the CVE is linked to a known
ransomware campaign, the CVSS base score is 9.0 or higher, or the vendor
has confirmed exploit attempts (`exploitationStatus` is
`exploited-reported`). "Today" is a rolling 24-hour window on `dateAdded` /
`lastUpdated`.

## Curated advisories

Most of the feed comes from the CISA KEV catalog, but a critical or
exploited vulnerability can be public for days before CISA adds it. Those
are covered by `scripts/curated-advisories.json`, a hand-maintained list of
non-KEV advisories in the same advisory schema, each sourced from an
official vendor advisory (and NVD where it carries the CVE). The hourly
build merges curated entries into the feed alongside KEV, deduplicated by
`cveId`.

Rules for curated entries:

- Real data only. Every field comes from the vendor advisory or NVD. A
  field the sources do not provide is `null`, never invented.
- `exploitationStatus` is `exploited-reported` when the vendor confirms
  exploit attempts. `known-exploited` is reserved for CISA KEV members; a
  curated entry must never claim it.
- `affectedVersions` lists versions affected by the vulnerability, from
  NVD where available. Fixed versions belong in `requiredAction`, never in
  `affectedVersions`. If no affected-version data is available, use `null`.
- `deploymentRisks` is an array of short strings stating what applying the
  fix or workaround may disrupt, taken only from the vendor advisory. Use
  `null` when the source states no deployment risks.
- If a curated CVE later lands in KEV, the KEV entry takes over: the feed
  keeps one entry, the KEV wording and due date win, and the curated
  entry's `firstSeen`, `cvss`, and `deploymentRisks` carry forward. The
  curated copy can then be removed from the file.
- A malformed curated file fails the hourly build loudly and writes
  nothing, so a bad edit can never silently drop curated entries.

## Integrity rules

- Real data only. Every field comes from CISA KEV, NVD, or a curated
  vendor advisory named in the entry's `sourceUrls` / `vendorSourceUrl`.
  A field the sources do not provide is `null` or an honest "not stated"
  note, never invented.
- Deduplication is by `cveId`. Revisions are tracked with `firstSeen`,
  `lastUpdated`, and `revision`.
- Consumers should poll at most hourly and use `generatedAt` to decide
  whether the feed is fresh. Data older than 25 hours should be treated
  as stale.

## Pre-built advisory pages

At build time (`npm run build`), `vite.config.js` writes a real HTML page at
`/watch/<CVE-ID>/` for every advisory added in the last 90 days, every advisory
whose fix is due within the next 14 days, and every curated vendor advisory
(capped at 200 pages). Each page carries its own title, description, canonical
address, Open Graph tags, structured data (TechArticle and BreadcrumbList), and a
plain-HTML summary, and is listed in `sitemap.xml`. Every other CVE still opens
through the app exactly as before. The build also regenerates
`advisories-lite.json` from `advisories.json`, so a build never ships a missing or
out-of-date lite file.
