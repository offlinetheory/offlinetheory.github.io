// watch-lite.mjs — builds the slim "lite" index for THE WATCH.
//
// public/watch/advisories.json is the full public feed (about 3 MB, with long
// descriptions, notes and source links for every advisory). The Watch list page
// only needs a few short fields per advisory to show its stats, filters and
// rows, so it loads public/watch/advisories-lite.json first (about 1/6 of the
// size) and fetches the full feed only when it is really needed (searching
// descriptions, or a detail page for a CVE that has no pre-built page).
//
// The lite file is derived from advisories.json and nothing else, so it can
// never disagree with the full feed. It is written:
//   * by scripts/build-watch.mjs on every hourly refresh (same run, same data),
//   * by `npm run build` (vite.config.js) from whatever advisories.json is
//     committed, so a build never ships a stale or missing lite file,
//   * on demand: `node scripts/watch-lite.mjs`.
//
// Only the Node standard library is used.

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const WATCH_DIR = join(__dirname, '..', 'public', 'watch')

export const LITE_FILE = 'advisories-lite.json'

/** Slim one advisory down to what the list page and its filters read. */
export function liteAdvisory(a) {
  return {
    cveId: a.cveId,
    vendor: a.vendor ?? null,
    product: a.product ?? null,
    vulnerabilityName: a.vulnerabilityName ?? null,
    dueDate: a.dueDate ?? null,
    dateAdded: a.dateAdded ?? null,
    knownRansomwareCampaignUse: Boolean(a.knownRansomwareCampaignUse),
    cvss: a.cvss && typeof a.cvss.baseScore === 'number'
      ? { baseScore: a.cvss.baseScore, baseSeverity: a.cvss.baseSeverity ?? null }
      : null,
  }
}

/** Build the lite feed object from the full feed object. */
export function buildLiteFeed(feed) {
  return {
    feed: 'offline-theory-watch-lite',
    version: '1.0.0',
    generatedAt: feed.generatedAt,
    catalogVersion: feed.catalogVersion,
    catalogDateReleased: feed.catalogDateReleased,
    counts: feed.counts,
    note: 'Slim index of advisories.json for fast page loads. Same advisories, same order, fewer fields. Use advisories.json for descriptions, required actions, notes and sources.',
    advisories: feed.advisories.map(liteAdvisory),
  }
}

/** Write advisories-lite.json next to advisories.json. Returns the path. */
export function writeLiteFeed(feed, dir = WATCH_DIR) {
  const out = join(dir, LITE_FILE)
  writeFileSync(out, JSON.stringify(buildLiteFeed(feed)))
  return out
}

/** Regenerate the lite file from the advisories.json on disk. Returns the path, or null if there is no full feed. */
export function writeLiteFromDisk(dir = WATCH_DIR) {
  const src = join(dir, 'advisories.json')
  if (!existsSync(src)) return null
  return writeLiteFeed(JSON.parse(readFileSync(src, 'utf8')), dir)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = writeLiteFromDisk()
  if (!out) {
    console.error('public/watch/advisories.json not found')
    process.exit(1)
  }
  console.log(`Wrote ${out}`)
}
