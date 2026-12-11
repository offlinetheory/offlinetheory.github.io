// build-watch.mjs — builds THE WATCH advisory feed from the CISA Known
// Exploited Vulnerabilities (KEV) catalog, enriched with CVSS data from NVD,
// plus curated vendor advisories from scripts/curated-advisories.json for
// critical or exploited vulnerabilities not yet in KEV.
//
// What it does:
//   1. Fetches the KEV catalog (authoritative, public).
//   2. Loads curated non-KEV advisories from scripts/curated-advisories.json.
//      Curated entries are merged alongside KEV, deduplicated by CVE ID. If
//      a curated CVE later lands in KEV, the KEV entry takes over, so there
//      is never a duplicate and a hand-added entry is never wiped by the
//      hourly rebuild.
//   3. Merges both sources with the existing local feed, deduplicating by
//      CVE ID. Each advisory keeps a firstSeen date; lastUpdated only moves
//      when the source data actually changed; a revision counter bumps on
//      each change.
//   4. Enriches a bounded batch of advisories with CVSS scores and affected
//      versions from the NVD API (no key; 5 requests per 30 seconds, so we
//      wait 6.5s between calls and cache every response). Entries that cannot
//      be enriched keep cvss: null and are marked not available; nothing is
//      invented.
//   5. Writes public/watch/advisories.json (the full feed),
//      public/watch/advisories-lite.json (a slim index of the same advisories
//      for fast page loads, see scripts/watch-lite.mjs) and
//      public/watch/daily-signal.json (the Daily Signal briefing for today).
//
// Usage:
//   node scripts/build-watch.mjs [--enrich N] [--kev-url URL]
//   Defaults: --enrich 30. Pass --enrich 0 to skip NVD entirely.
//   Exits non-zero and writes nothing if the KEV fetch fails or the curated
//   file is malformed.
//
// Only Node standard library plus global fetch. No other dependencies.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { writeLiteFeed } from './watch-lite.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const OUT_DIR = join(ROOT, 'public', 'watch')
const CACHE_DIR = join(__dirname, '.nvd-cache')
const KEV_URL = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
const CURATED_PATH = join(__dirname, 'curated-advisories.json')
const NVD_URL = 'https://services.nvd.nist.gov/rest/json/cves/2.0?cveId='
const NVD_DELAY_MS = 6500
const FEED_VERSION = '1.0.0'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
// The briefing date follows the publication's home timezone, America/Detroit,
// not UTC, so "today" matches the reader's day.
const today = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Detroit', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date())
const nowIso = () => new Date().toISOString()

function parseArgs(argv) {
  const args = { enrich: 30, kevUrl: KEV_URL }
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--enrich') args.enrich = parseInt(argv[i + 1], 10) || 0
    if (argv[i] === '--kev-url') args.kevUrl = argv[i + 1]
  }
  return args
}

function extractUrls(text) {
  if (!text) return []
  const found = text.match(/https?:\/\/[^\s;,)"]+/g) || []
  return [...new Set(found.map((u) => u.replace(/[.)]+$/, '')))]
}

function sourceHash(a) {
  const h = createHash('sha256')
  h.update(JSON.stringify([
    a.vendor, a.product, a.vulnerabilityName, a.description, a.requiredAction,
    a.dueDate, a.dateAdded, a.knownRansomwareCampaignUse, a.cwes, a.notes,
  ]))
  return h.digest('hex').slice(0, 16)
}

function kevToAdvisory(entry, existing) {
  const urls = extractUrls(entry.notes || '')
  const vendorUrl = urls.find((u) => !/cisa\.gov/i.test(u)) || null
  const advisory = {
    cveId: entry.cveID,
    vendor: entry.vendorProject || null,
    product: entry.product || null,
    vulnerabilityName: entry.vulnerabilityName || null,
    description: entry.shortDescription || null,
    requiredAction: entry.requiredAction || null,
    dueDate: entry.dueDate || null,
    dateAdded: entry.dateAdded || null,
    knownRansomwareCampaignUse: entry.knownRansomwareCampaignUse === 'Known',
    forensicTriage: entry.forensicTriage === 'Yes',
    cwes: Array.isArray(entry.cwes) ? entry.cwes : [],
    notes: entry.notes || null,
    sourceUrls: urls,
    vendorSourceUrl: vendorUrl,
    nvdUrl: `https://nvd.nist.gov/vuln/detail/${entry.cveID}`,
    cisaCatalogUrl: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    exploitationStatus: 'known-exploited',
    cvss: existing?.cvss ?? null,
    affectedVersions: existing?.affectedVersions ?? null,
    // Deployment risks are not part of the KEV catalog. A CVE that was
    // curated first keeps the vendor-stated risks when the KEV entry takes
    // over; otherwise this is null.
    deploymentRisks: existing?.deploymentRisks ?? null,
    firstSeen: existing?.firstSeen ?? today(),
    lastUpdated: existing?.lastUpdated ?? today(),
    revision: existing?.revision ?? 1,
  }
  if (existing) {
    const changed = sourceHash(advisory) !== sourceHash(existing)
    if (changed) {
      advisory.lastUpdated = today()
      advisory.revision = (existing.revision || 1) + 1
    } else {
      advisory.lastUpdated = existing.lastUpdated
      advisory.revision = existing.revision || 1
    }
  }
  return advisory
}

// Curated non-KEV advisories, from scripts/curated-advisories.json.
// The hash covers the authored source fields, so a change to the curated
// file bumps the revision exactly like a KEV source change does. It is a
// separate hash from sourceHash on purpose: the KEV hash must not change,
// or all 1,815 KEV revisions would bump on the next run.
function curatedSourceHash(a) {
  const h = createHash('sha256')
  h.update(JSON.stringify([
    a.vendor, a.product, a.vulnerabilityName, a.description, a.requiredAction,
    a.dueDate, a.dateAdded, a.knownRansomwareCampaignUse, a.cwes, a.notes,
    a.exploitationStatus, a.vendorSourceUrl, a.deploymentRisks,
  ]))
  return h.digest('hex').slice(0, 16)
}

// Builds a feed-schema advisory from a curated file entry. Tracking fields
// (firstSeen, lastUpdated, revision) carry forward from the existing feed
// entry when the content is unchanged, and seed from the file on first run.
// cvss and affectedVersions come from the file; the NVD enrichment and
// reconcile steps below may fill them in later for entries that lack them.
function curatedToAdvisory(entry, existing) {
  const advisory = {
    cveId: entry.cveId,
    vendor: entry.vendor || null,
    product: entry.product || null,
    vulnerabilityName: entry.vulnerabilityName || null,
    description: entry.description || null,
    requiredAction: entry.requiredAction || null,
    dueDate: entry.dueDate || null,
    dateAdded: entry.dateAdded || null,
    knownRansomwareCampaignUse: entry.knownRansomwareCampaignUse === true,
    forensicTriage: entry.forensicTriage === true,
    cwes: Array.isArray(entry.cwes) ? entry.cwes : null,
    notes: entry.notes || null,
    sourceUrls: Array.isArray(entry.sourceUrls) ? entry.sourceUrls : [],
    vendorSourceUrl: entry.vendorSourceUrl || null,
    nvdUrl: entry.nvdUrl || `https://nvd.nist.gov/vuln/detail/${entry.cveId}`,
    cisaCatalogUrl: entry.cisaCatalogUrl || null,
    exploitationStatus: entry.exploitationStatus || 'exploited-reported',
    cvss: entry.cvss || existing?.cvss || null,
    affectedVersions: entry.affectedVersions ?? existing?.affectedVersions ?? null,
    deploymentRisks: entry.deploymentRisks ?? existing?.deploymentRisks ?? null,
    firstSeen: existing?.firstSeen ?? entry.firstSeen ?? today(),
    lastUpdated: existing?.lastUpdated ?? entry.lastUpdated ?? today(),
    revision: existing?.revision ?? entry.revision ?? 1,
  }
  if (existing) {
    const changed = curatedSourceHash(advisory) !== curatedSourceHash(existing)
    if (changed) {
      advisory.lastUpdated = today()
      advisory.revision = (existing.revision || 1) + 1
    } else {
      advisory.lastUpdated = existing.lastUpdated
      advisory.revision = existing.revision || 1
    }
  }
  return advisory
}

// Loads the curated advisories file. A missing file means zero curated
// entries (the feed stays KEV-only); a malformed file is a hard failure so
// a bad edit can never silently drop curated entries from the feed.
function loadCurated() {
  if (!existsSync(CURATED_PATH)) {
    console.warn(`No curated advisories file at ${CURATED_PATH}, continuing with KEV only`)
    return []
  }
  let data
  try {
    data = JSON.parse(readFileSync(CURATED_PATH, 'utf8'))
  } catch (e) {
    console.error(`Curated advisories file is malformed JSON, aborting: ${e.message}`)
    process.exit(1)
  }
  const entries = Array.isArray(data?.advisories) ? data.advisories : []
  const valid = []
  for (const entry of entries) {
    if (!entry?.cveId) {
      console.warn('Skipping curated entry with no cveId')
      continue
    }
    if (entry.exploitationStatus === 'known-exploited') {
      // 'known-exploited' is reserved for CISA KEV members. A curated entry
      // claiming it is a data error; the KEV entry takes over if the CVE is
      // really in the catalog, so the curated copy must not claim the status.
      console.warn(`Skipping curated entry ${entry.cveId}: exploitationStatus 'known-exploited' is reserved for KEV members`)
      continue
    }
    valid.push(entry)
  }
  console.log(`Loaded ${valid.length} curated advisories (${entries.length - valid.length} skipped)`)
  return valid
}

function pickCvss(cve) {
  const metrics = cve.metrics || {}
  for (const key of ['cvssMetricV40', 'cvssMetricV31', 'cvssMetricV30', 'cvssMetricV2']) {
    const list = metrics[key]
    if (!Array.isArray(list) || list.length === 0) continue
    const primary = list.find((m) => m.type === 'Primary') || list[0]
    const d = primary.cvssData || {}
    return {
      version: d.version || null,
      baseScore: typeof d.baseScore === 'number' ? d.baseScore : null,
      baseSeverity: d.baseSeverity || null,
      vectorString: d.vectorString || null,
      source: primary.source || cve.sourceIdentifier || null,
    }
  }
  return null
}

function pickAffectedVersions(cve) {
  const out = []
  const affected = Array.isArray(cve.affected) ? cve.affected : []
  for (const entry of affected) {
    const data = Array.isArray(entry.affectedData) ? entry.affectedData : []
    for (const item of data) {
      const vendor = item.vendor || ''
      const product = item.product || ''
      // NVD often repeats the vendor at the start of the product name
      // ("Microsoft Microsoft Exchange Server ..."). Drop the duplicate.
      const name = (product.toLowerCase().startsWith(vendor.toLowerCase() + ' ') && vendor)
        ? product.slice(vendor.length + 1)
        : product
      // Only versions the source marks affected. NVD records also list
      // products that are explicitly unaffected (for example, Cloud NGFW
      // for CVE-2026-0342, where the vendor advisory says it is not
      // affected); those must never appear as affected versions. Entries
      // with no status field predate the field and are kept.
      const rawVersions = Array.isArray(item.versions) ? item.versions : []
      const versions = rawVersions.filter((v) => !v.status || v.status === 'affected')
      for (const v of versions) {
        const ver = (v.version || '').trim()
        if (!ver || ver === '-') continue
        const label = [name, ver].filter(Boolean).join(' ').trim()
        if (label && !out.includes(label)) out.push(label)
        if (out.length >= 10) return out
      }
      if (rawVersions.length === 0 && name) {
        if (!out.includes(name)) out.push(name)
      } else if (versions.length > 0 && !versions.some((v) => (v.version || '').trim() && v.version !== '-')) {
        if (name && !out.includes(name)) out.push(name)
      }
      if (out.length >= 10) return out
    }
  }
  return out.length ? out : null
}

async function fetchNvd(cveId) {
  const cacheFile = join(CACHE_DIR, `${cveId}.json`)
  if (existsSync(cacheFile)) {
    try { return JSON.parse(readFileSync(cacheFile, 'utf8')) } catch { /* fall through */ }
  }
  const res = await fetch(NVD_URL + encodeURIComponent(cveId), {
    headers: { 'User-Agent': 'OfflineTheory-TheWatch/1.0 (contact: offlinetheory.github.io)' },
  })
  if (res.status === 429) {
    const wait = parseInt(res.headers.get('retry-after') || '30', 10) * 1000
    console.warn(`NVD rate limited for ${cveId}, waiting ${wait}ms`)
    await sleep(wait)
    return null
  }
  if (!res.ok) {
    console.warn(`NVD ${res.status} for ${cveId}, skipping enrichment`)
    return null
  }
  const data = await res.json()
  mkdirSync(CACHE_DIR, { recursive: true })
  writeFileSync(cacheFile, JSON.stringify(data))
  return data
}

function buildDailySignal(advisories, generatedAt) {
  const day = today()
  const dayMs = 24 * 60 * 60 * 1000
  const now = Date.now()
  const withinDay = (d) => d && (now - new Date(d + 'T00:00:00Z').getTime()) < dayMs + 12 * 60 * 60 * 1000
  const isNew = (a) => withinDay(a.dateAdded)
  // Revised, not new: it was already in the feed before today and its
  // source data changed today. First-seen entries do not count as updates,
  // otherwise a first seed would report every advisory as "updated".
  const isUpdated = (a) => !isNew(a) && a.firstSeen < day && withinDay(a.lastUpdated) && (a.revision || 1) > 1
  const dueSoon = (a) => {
    if (!a.dueDate) return false
    const diff = new Date(a.dueDate + 'T00:00:00Z').getTime() - now
    return diff >= -dayMs && diff <= 7 * dayMs
  }
  // 'exploited-reported' counts as urgent: the vendor has confirmed exploit
  // attempts, and these entries have no KEV due date to trigger urgency.
  const isUrgent = (a) => dueSoon(a) || a.knownRansomwareCampaignUse || (a.cvss?.baseScore ?? 0) >= 9.0 || a.exploitationStatus === 'exploited-reported'
  const brief = (a) => ({
    cveId: a.cveId,
    vendor: a.vendor,
    product: a.product,
    vulnerabilityName: a.vulnerabilityName,
    cvss: a.cvss,
    dueDate: a.dueDate,
    dateAdded: a.dateAdded,
    knownRansomwareCampaignUse: a.knownRansomwareCampaignUse,
    exploitationStatus: a.exploitationStatus,
    requiredAction: a.requiredAction,
    nvdUrl: a.nvdUrl,
    vendorSourceUrl: a.vendorSourceUrl,
  })
  const newList = advisories.filter(isNew).map(brief)
  const updatedList = advisories.filter(isUpdated).map(brief)
  const dueList = advisories.filter(dueSoon).map(brief)
  // Most urgent, capped: the full urgent set can be hundreds of entries
  // (every known-ransomware CVE qualifies), so the briefing shows the top
  // 25 by actionability, and the summary keeps the honest full count.
  // Actionability tiers: (0) vendor-confirmed exploited or fix due within
  // 7 days, (1) added in the last 30 days, (2) everything else urgent.
  // Within a tier: due date soonest, then highest CVSS, then most recently
  // added. An old entry is never "most urgent today" just because it has
  // an old due date.
  const dueSoonFlag = (a) => {
    if (!a.dueDate) return false
    const diff = new Date(a.dueDate + 'T00:00:00Z').getTime() - Date.now()
    return diff >= -dayMs && diff <= 7 * dayMs
  }
  const addedDaysAgo = (a) => {
    if (!a.dateAdded) return Infinity
    return Math.floor((Date.now() - new Date(a.dateAdded + 'T00:00:00Z').getTime()) / dayMs)
  }
  const tier = (a) => (dueSoonFlag(a) || a.exploitationStatus === 'exploited-reported' ? 0 : (addedDaysAgo(a) <= 30 ? 1 : 2))
  const urgentAll = advisories.filter(isUrgent)
  urgentAll.sort((a, b) => {
    const ta = tier(a)
    const tb = tier(b)
    if (ta !== tb) return ta - tb
    if (ta === 0) {
      // Vendor-confirmed exploitation outranks a scheduled due date.
      const ea = a.exploitationStatus === 'exploited-reported' ? 0 : 1
      const eb = b.exploitationStatus === 'exploited-reported' ? 0 : 1
      if (ea !== eb) return ea - eb
      if (a.dueDate !== b.dueDate) return (a.dueDate || '').localeCompare(b.dueDate || '')
    }
    const cvssDiff = (b.cvss?.baseScore ?? -1) - (a.cvss?.baseScore ?? -1)
    if (cvssDiff !== 0) return cvssDiff
    return (b.dateAdded || '').localeCompare(a.dateAdded || '')
  })
  const urgentList = urgentAll.slice(0, 25).map(brief)
  return {
    feed: 'offline-theory-daily-signal',
    version: FEED_VERSION,
    date: day,
    generatedAt,
    source: 'CISA Known Exploited Vulnerabilities catalog and curated vendor advisories, enriched with NVD CVSS data where available.',
    summary: {
      newToday: newList.length,
      updatedToday: updatedList.length,
      dueSoon: dueList.length,
      urgent: urgentAll.length,
      urgentShown: urgentList.length,
      totalTracked: advisories.length,
    },
    newToday: newList,
    updatedToday: updatedList,
    dueSoon: dueList,
    urgent: urgentList,
    actionsToday: urgentList.map((a) => ({
      cveId: a.cveId,
      vendor: a.vendor,
      product: a.product,
      dueDate: a.dueDate,
      requiredAction: a.requiredAction,
      nvdUrl: a.nvdUrl,
      vendorSourceUrl: a.vendorSourceUrl,
    })),
  }
}

async function main() {
  const args = parseArgs(process.argv)
  console.log(`Fetching KEV catalog from ${args.kevUrl}`)
  const res = await fetch(args.kevUrl, {
    headers: { 'User-Agent': 'OfflineTheory-TheWatch/1.0 (contact: offlinetheory.github.io)' },
  })
  if (!res.ok) {
    console.error(`KEV fetch failed: HTTP ${res.status}`)
    process.exit(1)
  }
  const kev = await res.json()
  const entries = Array.isArray(kev.vulnerabilities) ? kev.vulnerabilities : []
  if (entries.length === 0) {
    console.error('KEV catalog returned no vulnerabilities, aborting')
    process.exit(1)
  }
  console.log(`KEV catalog ${kev.catalogVersion}, released ${kev.dateReleased}, ${entries.length} entries`)

  const feedPath = join(OUT_DIR, 'advisories.json')
  let existingMap = new Map()
  if (existsSync(feedPath)) {
    try {
      const prev = JSON.parse(readFileSync(feedPath, 'utf8'))
      for (const a of prev.advisories || []) existingMap.set(a.cveId, a)
      console.log(`Loaded ${existingMap.size} existing advisories for merge`)
    } catch (e) {
      console.warn('Could not read existing feed, starting fresh:', e.message)
    }
  }

  const merged = new Map()
  for (const entry of entries) {
    if (!entry.cveID) continue
    merged.set(entry.cveID, kevToAdvisory(entry, existingMap.get(entry.cveID)))
  }
  // Curated non-KEV advisories merge alongside KEV, keyed by CVE ID. A CVE
  // that later lands in KEV is already in the map above, so the KEV entry
  // takes over and there is never a duplicate. A curated entry that is not
  // in KEV survives every hourly rebuild because it is re-read from the
  // curated file each run, not carried only in the previous feed output.
  const curated = loadCurated()
  let curatedAdded = 0
  let curatedSuperseded = 0
  for (const entry of curated) {
    if (merged.has(entry.cveId)) {
      console.log(`${entry.cveId} is now in KEV; KEV entry takes over (curated copy can be removed from scripts/curated-advisories.json)`)
      curatedSuperseded++
      continue
    }
    merged.set(entry.cveId, curatedToAdvisory(entry, existingMap.get(entry.cveId)))
    curatedAdded++
  }
  console.log(`Curated: ${curatedAdded} added, ${curatedSuperseded} superseded by KEV`)
  const advisories = [...merged.values()].sort((a, b) =>
    (b.dateAdded || '').localeCompare(a.dateAdded || '') || a.cveId.localeCompare(b.cveId))
  console.log(`Merged feed: ${advisories.length} advisories`)

  // Reconcile enriched entries against the local NVD cache. This re-derives
  // CVSS and affected versions from cached responses, so fixes to the
  // parsing logic apply on the next run without re-fetching from NVD.
  let reconciled = 0
  for (const a of advisories) {
    if (!a.cvss) continue
    const cacheFile = join(CACHE_DIR, `${a.cveId}.json`)
    if (!existsSync(cacheFile)) continue
    try {
      const data = JSON.parse(readFileSync(cacheFile, 'utf8'))
      const cve = data?.vulnerabilities?.[0]?.cve
      if (!cve) continue
      const cvss = pickCvss(cve)
      if (cvss) a.cvss = cvss
      const versions = pickAffectedVersions(cve)
      if (versions) a.affectedVersions = versions
      reconciled++
    } catch { /* keep the stored values */ }
  }
  if (reconciled) console.log(`Reconciled ${reconciled} enriched advisories from the NVD cache`)

  // NVD enrichment, most recent first, bounded per run.
  const unenriched = advisories.filter((a) => !a.cvss)
  const batch = unenriched.slice(0, Math.max(0, args.enrich))
  let enriched = 0
  for (const a of batch) {
    const data = await fetchNvd(a.cveId)
    if (data?.vulnerabilities?.length) {
      const cve = data.vulnerabilities[0].cve
      const cvss = pickCvss(cve)
      if (cvss) {
        a.cvss = cvss
        const versions = pickAffectedVersions(cve)
        if (versions) a.affectedVersions = versions
        enriched++
        console.log(`Enriched ${a.cveId}: CVSS ${cvss.baseScore} ${cvss.baseSeverity}`)
      }
    }
    await sleep(NVD_DELAY_MS)
  }
  console.log(`Enriched ${enriched} of ${batch.length} attempted; ${unenriched.length - batch.length} unenriched remain for later runs`)

  const generatedAt = nowIso()
  const feed = {
    feed: 'offline-theory-watch',
    version: FEED_VERSION,
    generatedAt,
    catalogVersion: kev.catalogVersion || null,
    catalogDateReleased: kev.dateReleased || null,
    source: 'CISA Known Exploited Vulnerabilities (KEV) catalog, plus curated vendor advisories for critical or exploited vulnerabilities not yet in KEV. CVSS scores and affected versions come from NVD where available; entries without a CVSS score were not yet enriched and are marked as not available, never estimated. Curated entries carry the vendor advisory as their source.',
    counts: {
      total: advisories.length,
      withCvss: advisories.filter((a) => a.cvss).length,
      knownRansomware: advisories.filter((a) => a.knownRansomwareCampaignUse).length,
      curated: advisories.filter((a) => a.exploitationStatus !== 'known-exploited').length,
      dueSoon: advisories.filter((a) => {
        if (!a.dueDate) return false
        const diff = new Date(a.dueDate + 'T00:00:00Z').getTime() - Date.now()
        return diff >= -24 * 60 * 60 * 1000 && diff <= 7 * 24 * 60 * 60 * 1000
      }).length,
    },
    advisories,
  }

  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(feedPath, JSON.stringify(feed, null, 2))
  console.log(`Wrote ${feedPath} (${advisories.length} advisories)`)

  // Slim index for fast page loads, written from the exact same data in the same run.
  console.log(`Wrote ${writeLiteFeed(feed)}`)

  const signal = buildDailySignal(advisories, generatedAt)
  writeFileSync(join(OUT_DIR, 'daily-signal.json'), JSON.stringify(signal, null, 2))
  console.log(`Wrote daily-signal.json (new ${signal.summary.newToday}, updated ${signal.summary.updatedToday}, urgent ${signal.summary.urgent})`)
}

main().catch((e) => {
  console.error('build-watch failed:', e)
  process.exit(1)
})
