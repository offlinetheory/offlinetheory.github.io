// Builds the two small, same-origin files the threat map reads:
//   public/data/threat-map.json       — map, panels and freshness (small)
//   public/data/threat-timeline.json  — bottom timeline series (small)
//
// Inputs:
//   - Cloudflare Radar Layer 7 attack API (aggregated percentages only;
//     token from CLOUDFLARE_RADAR_API_TOKEN, never written anywhere)
//   - data/threat-intel-snapshot.json (DShield, NVD, CISA KEV), produced
//     by scripts/build-threat-intel-snapshot.mjs just before this script.
//
// Nothing here invents a figure. Every number is either a Cloudflare Radar
// percentage / relative volume or a provider count from the snapshot. If a
// request fails, the previous published value is kept and marked stale.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = process.cwd()
const MAP_OUT = 'public/data/threat-map.json'
const TIMELINE_OUT = 'public/data/threat-timeline.json'
const INTEL_FILE = 'data/threat-intel-snapshot.json'
const API = 'https://api.cloudflare.com/client/v4/radar/attacks/layer7'
const TOKEN = process.env.CLOUDFLARE_RADAR_API_TOKEN || ''
const FETCH_TIMEOUT_MS = 20000
export const REFRESH_MINUTES = 30

// Attack types are Cloudflare's own Layer 7 mitigation products, grouped.
export const ATTACK_TYPES = [
  { key: 'web', label: 'Web attacks', products: ['WAF'], note: 'Requests blocked by web application firewall rules (injection, exploits, scanners).' },
  { key: 'ddos', label: 'DDoS', products: ['DDOS'], note: 'Requests mitigated as HTTP DDoS floods.' },
  { key: 'bots', label: 'Bots', products: ['BOT_MANAGEMENT'], note: 'Automated requests stopped by bot management.' },
  { key: 'blocked', label: 'Blocked sources', products: ['IP_REPUTATION', 'ACCESS_RULES'], note: 'Requests from IPs with a bad reputation or blocked by access rules.' },
  { key: 'api', label: 'API abuse', products: ['API_SHIELD', 'DATA_LOSS_PREVENTION'], note: 'Requests blocked by API protection or data-loss rules.' },
]

export const INTERVALS = [
  { key: '1h', label: '1 hour', hours: 1, agg: '15m' },
  { key: '24h', label: '24 hours', hours: 24, agg: '15m' },
  { key: '30d', label: '1 month', hours: 30 * 24, agg: '1h' },
]

const CWE_NAMES = {
  'CWE-20': 'Improper input validation', 'CWE-22': 'Path traversal', 'CWE-59': 'Improper link resolution',
  'CWE-77': 'Command injection', 'CWE-78': 'OS command injection', 'CWE-79': 'Cross-site scripting',
  'CWE-89': 'SQL injection', 'CWE-94': 'Code injection', 'CWE-119': 'Memory buffer overflow',
  'CWE-120': 'Buffer overflow', 'CWE-121': 'Stack buffer overflow', 'CWE-122': 'Heap buffer overflow',
  'CWE-125': 'Out-of-bounds read', 'CWE-200': 'Exposure of sensitive information',
  'CWE-269': 'Improper privilege management', 'CWE-284': 'Improper access control',
  'CWE-285': 'Improper authorization', 'CWE-287': 'Improper authentication',
  'CWE-306': 'Missing authentication', 'CWE-307': 'Excessive authentication attempts',
  'CWE-352': 'Cross-site request forgery', 'CWE-362': 'Race condition',
  'CWE-400': 'Uncontrolled resource consumption', 'CWE-416': 'Use after free',
  'CWE-434': 'Unrestricted file upload', 'CWE-476': 'Null pointer dereference',
  'CWE-502': 'Deserialization of untrusted data', 'CWE-601': 'Open redirect',
  'CWE-611': 'XML external entity reference', 'CWE-639': 'Authorization bypass via user-controlled key',
  'CWE-732': 'Incorrect permission assignment', 'CWE-770': 'Allocation without limits',
  'CWE-787': 'Out-of-bounds write', 'CWE-798': 'Hard-coded credentials',
  'CWE-862': 'Missing authorization', 'CWE-863': 'Incorrect authorization',
  'CWE-918': 'Server-side request forgery',
}

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) } catch { return null }
}

function writeJson(file, value) {
  const full = path.join(ROOT, file)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, `${JSON.stringify(value)}\n`)
}

const num = (value) => {
  const n = typeof value === 'number' ? value : Number.parseFloat(value)
  return Number.isFinite(n) ? n : null
}

const round = (value, digits = 3) => Math.round(value * 10 ** digits) / 10 ** digits

function floorTo15(date) {
  const ms = 15 * 60 * 1000
  return new Date(Math.floor(date.getTime() / ms) * ms)
}

async function radar(endpoint, params) {
  const url = new URL(`${API}/${endpoint}`)
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    for (const item of Array.isArray(value) ? value : [value]) url.searchParams.append(key, String(item))
  }
  url.searchParams.set('format', 'JSON')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json', Authorization: `Bearer ${TOKEN}` },
    })
    let body = null
    try { body = await response.json() } catch { /* handled below */ }
    if (!response.ok || body?.success !== true || !body.result) {
      const errors = Array.isArray(body?.errors) ? body.errors.map((e) => `${e?.code ?? ''} ${e?.message ?? ''}`.trim()).join('; ') : ''
      throw new Error(`${endpoint}: HTTP ${response.status}${errors ? ` (${errors.slice(0, 200)})` : ''}`)
    }
    return body.result
  } finally {
    clearTimeout(timer)
  }
}

function pickCountry(row, side) {
  const keys = Object.keys(row || {})
  const alphaKey = keys.find((k) => k.toLowerCase() === `${side}countryalpha2`) || keys.find((k) => /alpha2$/i.test(k))
  const nameKey = keys.find((k) => k.toLowerCase() === `${side}countryname`) || keys.find((k) => /countryname$/i.test(k))
  const code = String(row?.[alphaKey] || '').toUpperCase()
  const name = String(row?.[nameKey] || '').trim()
  return /^[A-Z]{2}$/.test(code) && name ? { code, name } : null
}

export function parsePairs(result) {
  const rows = Array.isArray(result?.top_0) ? result.top_0 : []
  return rows.map((row) => {
    const origin = pickCountry(row, 'origin')
    const target = pickCountry(row, 'target')
    const value = num(row?.value)
    if (!origin || !target || value === null || value < 0 || value > 100) return null
    return { o: origin.code, on: origin.name, t: target.code, tn: target.name, v: round(value) }
  }).filter(Boolean)
}

export function parseLocations(result, side) {
  const rows = Array.isArray(result?.top_0) ? result.top_0 : []
  return rows.map((row) => {
    const country = pickCountry(row, side)
    const value = num(row?.value)
    if (!country || value === null) return null
    return { code: country.code, name: country.name, v: round(value, 2) }
  }).filter(Boolean)
}

export function parseProductSummary(result) {
  const summary = result?.summary_0 || {}
  const upper = Object.fromEntries(Object.entries(summary).map(([k, v]) => [k.toUpperCase(), num(v)]))
  const shares = {}
  for (const type of ATTACK_TYPES) {
    const values = type.products.map((p) => upper[p]).filter((v) => v !== null && v !== undefined)
    shares[type.key] = values.length ? round(values.reduce((a, b) => a + b, 0), 2) : 0
  }
  return shares
}

export function parseTimeseries(groupsResult, totalResult) {
  const groups = groupsResult?.serie_0 || {}
  const total = totalResult?.serie_0 || {}
  const timestamps = Array.isArray(total.timestamps) ? total.timestamps : Array.isArray(groups.timestamps) ? groups.timestamps : []
  const totals = (Array.isArray(total.values) ? total.values : []).map((v) => num(v) ?? 0)
  const upper = Object.fromEntries(Object.entries(groups).map(([k, v]) => [k.toUpperCase(), v]))
  const byType = {}
  for (const type of ATTACK_TYPES) {
    byType[type.key] = timestamps.map((_, i) => {
      const share = type.products.reduce((sum, p) => sum + (num(upper[p]?.[i]) ?? 0), 0) / 100
      const relative = totals.length ? (totals[i] ?? 0) : 1
      return round(share * relative, 4)
    })
  }
  return { timestamps, total: totals.map((v) => round(v, 4)), byType, relative: totals.length > 0 }
}

async function collectInterval(interval, now, anchor = null) {
  const end = floorTo15(anchor || now)
  const start = new Date(end.getTime() - interval.hours * 3600 * 1000)
  const range = { dateStart: start.toISOString().replace('.000', ''), dateEnd: end.toISOString().replace('.000', '') }
  const errors = []
  const attempt = async (label, fn) => {
    try { return await fn() } catch (error) { errors.push(`${label}: ${error.message}`); return null }
  }
  const [pairsRes, originsRes, targetsRes, summaryRes, groupsRes, totalRes] = await Promise.all([
    attempt('pairs', () => radar('top/attacks', { ...range, limit: 50, normalization: 'PERCENTAGE' })),
    attempt('origins', () => radar('top/locations/origin', { ...range, limit: 10 })),
    attempt('targets', () => radar('top/locations/target', { ...range, limit: 10 })),
    attempt('types', () => radar('summary/mitigation_product', range)),
    attempt('timeline-types', () => radar('timeseries_groups/mitigation_product', { ...range, aggInterval: interval.agg, normalization: 'PERCENTAGE' })),
    attempt('timeline-total', () => radar('timeseries', { ...range, aggInterval: interval.agg, normalization: 'MIN0_MAX' })),
  ])
  // Country pairs per attack type. The API takes one product per request,
  // so multi-product types are combined using each product's share.
  const productShares = Object.fromEntries(Object.entries(summaryRes?.summary_0 || {}).map(([k, v]) => [k.toUpperCase(), num(v) ?? 0]))
  const typePairs = {}
  await Promise.all(ATTACK_TYPES.map(async (type) => {
    const lists = await Promise.all(type.products.map(async (product) => {
      const result = await attempt(`pairs-${type.key}-${product}`, () => radar('top/attacks', {
        ...range, limit: 25, normalization: 'PERCENTAGE', mitigationProduct: product.toLowerCase(),
      }))
      return result ? { product, pairs: parsePairs(result) } : null
    }))
    const ok = lists.filter(Boolean)
    if (!ok.length) return
    if (ok.length === 1) { typePairs[type.key] = ok[0].pairs; return }
    const weightTotal = ok.reduce((sum, l) => sum + (productShares[l.product] || 0), 0)
    const combined = new Map()
    for (const list of ok) {
      const weight = weightTotal ? (productShares[list.product] || 0) / weightTotal : 1 / ok.length
      for (const pair of list.pairs) {
        const key = `${pair.o}:${pair.t}`
        const cur = combined.get(key) || { ...pair, v: 0 }
        cur.v = round(cur.v + pair.v * weight)
        combined.set(key, cur)
      }
    }
    typePairs[type.key] = [...combined.values()].filter((p) => p.v > 0).sort((a, b) => b.v - a.v).slice(0, 25)
  }))
  const meta = pairsRes?.meta || originsRes?.meta || null
  return {
    errors,
    map: {
      start: range.dateStart,
      end: range.dateEnd,
      lastUpdated: meta?.lastUpdated || null,
      pairs: pairsRes ? parsePairs(pairsRes) : null,
      typePairs: Object.keys(typePairs).length ? typePairs : null,
      origins: originsRes ? parseLocations(originsRes, 'origin') : null,
      targets: targetsRes ? parseLocations(targetsRes, 'target') : null,
      typeShares: summaryRes ? parseProductSummary(summaryRes) : null,
    },
    timeline: groupsRes || totalRes ? { agg: interval.agg, ...parseTimeseries(groupsRes, totalRes) } : null,
  }
}

// Keep each field from the previous file when the new fetch did not return it.
function mergeInterval(next, previous) {
  if (!previous) return next
  const merged = { ...next }
  for (const key of ['pairs', 'typePairs', 'origins', 'targets', 'typeShares']) {
    if (merged[key] == null && previous[key] != null) merged[key] = previous[key]
  }
  if (!merged.lastUpdated) merged.lastUpdated = previous.lastUpdated || null
  return merged
}

function legacyPairs() {
  // First-run fallback: the 24-hour pairs the previous pipeline published.
  const legacy = readJson('public/data/cloudflare-attack-pairs.json')
  if (!legacy?.pairs?.length) return null
  return {
    start: legacy.meta?.dateRange?.[0]?.startTime || null,
    end: legacy.meta?.dateRange?.[0]?.endTime || null,
    lastUpdated: legacy.meta?.lastUpdated || null,
    fetchedAt: legacy.provider?.fetchedAt || null,
    pairs: legacy.pairs.map((p) => ({ o: p.originCountryAlpha2, on: p.originCountryName, t: p.targetCountryAlpha2, tn: p.targetCountryName, v: round(p.value) })),
    typePairs: null, origins: null, targets: null, typeShares: null,
  }
}

function buildIntel(intel, now) {
  const dashboard = intel?.dashboard || {}
  const providers = intel?.providers || {}
  const sources = (dashboard.sources || [])
    .filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lon))
    .map((s) => ({ country: s.country, code: s.countryCode, lat: round(s.lat, 2), lon: round(s.lon, 2), reports: s.reports, targets: s.targets }))
  const portsRaw = Array.isArray(dashboard.ports?.topports) ? dashboard.ports.topports : []
  const ports = portsRaw.slice(0, 10).map((p) => ({ port: p.targetport, records: p.records, sources: p.sources }))
  const cweCounts = new Map()
  const since48h = now.getTime() - 48 * 3600 * 1000
  let published7d = 0
  const since7d = now.getTime() - 7 * 24 * 3600 * 1000
  const nvdDaily = new Map()
  for (const item of dashboard.nvd?.vulnerabilities || []) {
    const cve = item.cve
    const at = Date.parse(cve?.published || '')
    if (!Number.isFinite(at)) continue
    if (at >= since7d) {
      published7d += 1
      const day = new Date(at).toISOString().slice(0, 10)
      nvdDaily.set(day, (nvdDaily.get(day) || 0) + 1)
    }
    if (at < since48h) continue
    const primary = (cve.weaknesses || []).find((w) => w.type === 'Primary')
    const descriptions = primary ? primary.description || [] : (cve.weaknesses || []).flatMap((w) => w.description || [])
    for (const id of new Set(descriptions.filter((d) => d.lang === 'en').map((d) => d.value))) {
      if (/^CWE-\d+$/.test(id)) cweCounts.set(id, (cweCounts.get(id) || 0) + 1)
    }
  }
  const cwe = [...cweCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([id, count]) => ({ id, name: CWE_NAMES[id] || id, count }))
  const kev = dashboard.kev || null
  const freshness = (p) => (p ? { status: p.status || null, fetchedAt: p.fetchedAt || null } : null)
  return {
    dshield: {
      sources,
      ports,
      portsDate: dashboard.ports?.date || null,
      infocon: dashboard.infocon?.status || null,
      daily: (dashboard.dailySummary || []).map((d) => ({ date: d.date, records: d.records })),
    },
    kev: kev ? {
      total: kev.totalKnownExploited ?? null,
      added7d: kev.addedLast7Days ?? null,
      added30d: kev.addedLast30Days ?? null,
      catalogDate: kev.catalogDate || null,
      recent: (kev.recent || []).slice(0, 8).map((r) => ({ id: r.cveID, vendor: r.vendorProject, product: r.product, name: r.vulnerabilityName, dateAdded: r.dateAdded })),
    } : null,
    nvd: { cwe48h: cwe, published7d, daily: [...nvdDaily.entries()].sort().map(([date, count]) => ({ date, count })) },
    providers: {
      dshield: freshness(providers.dshield),
      nvd: freshness(providers.nvd),
      cisa_kev: freshness(providers.cisa_kev),
    },
  }
}

export async function main(now = new Date()) {
  const previousMap = readJson(MAP_OUT)
  const previousTimeline = readJson(TIMELINE_OUT)
  const intel = readJson(INTEL_FILE)
  const intervals = {}
  const timelines = {}
  const errors = []
  let fetchedAny = false

  if (TOKEN) {
    // Cloudflare's aggregates lag real time by an hour or more, so the
    // 1-hour window ends at the dataset's lastUpdated time, not at "now".
    const longer = await Promise.all(INTERVALS.filter((i) => i.key !== '1h').map((interval) => collectInterval(interval, now)))
    const anchorIso = longer.find((r) => r.map.lastUpdated)?.map.lastUpdated
    const anchor = anchorIso ? new Date(anchorIso) : null
    const oneHour = await collectInterval(INTERVALS.find((i) => i.key === '1h'), now, anchor)
    const byKey = { '1h': oneHour, '24h': longer[0], '30d': longer[1] }
    const results = INTERVALS.map((interval) => byKey[interval.key])
    INTERVALS.forEach((interval, i) => {
      const result = results[i]
      errors.push(...result.errors.map((e) => `${interval.key} ${e}`))
      if (result.map.pairs || result.map.origins) fetchedAny = true
      intervals[interval.key] = mergeInterval(result.map, previousMap?.cloudflare?.intervals?.[interval.key])
      timelines[interval.key] = result.timeline || previousTimeline?.cloudflare?.[interval.key] || null
    })
  } else {
    errors.push('CLOUDFLARE_RADAR_API_TOKEN is not configured')
    for (const interval of INTERVALS) {
      intervals[interval.key] = previousMap?.cloudflare?.intervals?.[interval.key] || null
      timelines[interval.key] = previousTimeline?.cloudflare?.[interval.key] || null
    }
  }
  if (!intervals['24h']?.pairs) intervals['24h'] = legacyPairs() || intervals['24h']

  const generatedAt = now.toISOString()
  const cloudflare = {
    status: fetchedAny ? (errors.length ? 'partial' : 'live') : (Object.values(intervals).some((v) => v?.pairs) ? 'stale' : 'offline'),
    fetchedAt: fetchedAny ? generatedAt : previousMap?.cloudflare?.fetchedAt || intervals['24h']?.fetchedAt || null,
    errors: errors.slice(0, 12),
    intervals,
  }
  const intelData = buildIntel(intel, now)
  writeJson(MAP_OUT, {
    schemaVersion: 2,
    generatedAt,
    refreshMinutes: REFRESH_MINUTES,
    types: ATTACK_TYPES.map(({ key, label, note }) => ({ key, label, note })),
    intervals: INTERVALS.map(({ key, label }) => ({ key, label })),
    cloudflare,
    ...intelData,
  })
  writeJson(TIMELINE_OUT, {
    schemaVersion: 1,
    generatedAt,
    cloudflare: timelines,
    dshieldDaily: intelData.dshield.daily,
    nvdDaily: intelData.nvd.daily,
  })
  console.log(`Wrote ${MAP_OUT} and ${TIMELINE_OUT}; Cloudflare ${cloudflare.status}${errors.length ? ` (${errors.length} issue(s): ${errors.slice(0, 3).join(' | ')})` : ''}.`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}
