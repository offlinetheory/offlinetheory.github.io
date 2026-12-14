// Crowd reports: bucketed counters in Redis, a 7-day baseline, and the
// verdict. Every number returned here is a real count from the store.
// When there is too little history to compare against, the verdict says so
// instead of guessing.
import { pipeline, storeEnabled } from './store.js'
import { fetchOfficial } from './feeds.js'

export const MIN_REPORTS = Number(process.env.MIN_REPORTS || 10)   // reports in the last hour before a crowd signal can count
export const SPIKE_RATIO = Number(process.env.SPIKE_RATIO || 3)    // times the normal hourly rate
export const MIN_HISTORY_HOURS = 24                                  // hours of collection before a baseline is used
const BASELINE_HOURS = 24 * 7
const MIN = 60_000, QUARTER = 15 * MIN, HOUR = 60 * MIN

const k = {
  minute: (s, m) => 'ot:r:m:' + s + ':' + m,
  quarter: (s, q) => 'ot:r:q:' + s + ':' + q,
  hour: (s, h) => 'ot:r:h:' + s + ':' + h,
  cats: (s, q) => 'ot:r:c:' + s + ':' + q,
  started: 'ot:meta:started',
}

/** Record one report. Caller has already validated and rate-limited it. */
export async function recordReport(slug, category, now = Date.now()) {
  const m = Math.floor(now / MIN), q = Math.floor(now / QUARTER), h = Math.floor(now / HOUR)
  await pipeline([
    ['SET', k.started, String(now), 'NX'],
    ['INCR', k.minute(slug, m)], ['EXPIRE', k.minute(slug, m), 2 * 3600],
    ['INCR', k.quarter(slug, q)], ['EXPIRE', k.quarter(slug, q), 26 * 3600],
    ['INCR', k.hour(slug, h)], ['EXPIRE', k.hour(slug, h), 8 * 86400],
    ['HINCRBY', k.cats(slug, q), category, 1], ['EXPIRE', k.cats(slug, q), 2 * 3600],
  ])
}

const num = (v) => Number(v || 0)

/** Mark when collection started (first request), so baselines count only real hours. */
async function started(now) {
  const [, v] = await pipeline([['SET', k.started, String(now), 'NX'], ['GET', k.started]])
  return Number(v) || now
}

function baselineWindow(startMs, now) {
  const curHour = Math.floor(now / HOUR)
  const firstFull = Math.ceil(startMs / HOUR)
  const from = Math.max(firstFull, curHour - BASELINE_HOURS)
  const hours = []
  for (let h = from; h < curHour; h++) hours.push(h)
  return hours
}

/** Counts for many services at once: last 60 minutes and baseline per hour. */
export async function crowdSummary(slugs, now = Date.now()) {
  if (!storeEnabled) return null
  const start = await started(now)
  const m = Math.floor(now / MIN)
  const hours = baselineWindow(start, now)
  const cmds = []
  for (const s of slugs) {
    const mins = []; for (let i = 0; i < 60; i++) mins.push(k.minute(s, m - i))
    cmds.push(['MGET', ...mins])
    cmds.push(hours.length ? ['MGET', ...hours.map((h) => k.hour(s, h))] : ['GET', 'ot:none'])
  }
  const res = await pipeline(cmds)
  const out = {}
  slugs.forEach((s, i) => {
    const lastHour = (res[2 * i] || []).reduce((a, v) => a + num(v), 0)
    const hourly = hours.length ? (res[2 * i + 1] || []).map(num) : []
    const total = hourly.reduce((a, v) => a + v, 0)
    out[s] = {
      lastHour,
      baselinePerHour: hours.length ? Math.round((total / hours.length) * 100) / 100 : null,
      historyHours: hours.length,
      enoughHistory: hours.length >= MIN_HISTORY_HOURS,
    }
  })
  return { since: new Date(start).toISOString(), services: out }
}

/** Full crowd detail for one service: last hour, 12-hour series, categories. */
export async function crowdDetail(slug, now = Date.now()) {
  const sum = await crowdSummary([slug], now)
  if (!sum) return { enabled: false }
  const q = Math.floor(now / QUARTER)
  const quarters = []; for (let i = 47; i >= 0; i--) quarters.push(q - i)
  const res = await pipeline([
    ['MGET', ...quarters.map((x) => k.quarter(slug, x))],
    ...[0, 1, 2, 3, 4].map((i) => ['HGETALL', k.cats(slug, q - i)]),
  ])
  const series = quarters.map((x, i) => ({ t: new Date(x * QUARTER).toISOString(), count: num(res[0][i]) }))
  const categories = {}
  for (const flat of res.slice(1)) for (let i = 0; i < (flat || []).length; i += 2) categories[flat[i]] = (categories[flat[i]] || 0) + num(flat[i + 1])
  return { enabled: true, since: sum.since, ...sum.services[slug], series, seriesBucketMinutes: 15, categories, categoriesWindowMinutes: 75 }
}

/** Verdict from the official status plus real crowd counts against a real baseline. */
export function verdict(official, crowd) {
  const lvl = official?.level || 'unknown'
  const enabled = Boolean(crowd && crowd.lastHour != null)
  const spike = enabled && crowd.enoughHistory && crowd.lastHour >= MIN_REPORTS &&
    crowd.lastHour >= SPIKE_RATIO * Math.max(crowd.baselinePerHour || 0, 1)
  let state, headline
  if (lvl === 'major') { state = 'down'; headline = 'Down: the provider reports a major outage' }
  else if (lvl === 'partial') { state = 'problems'; headline = 'Problems: the provider reports a partial outage' }
  else if (lvl === 'degraded') { state = 'problems'; headline = 'Problems: the provider reports degraded service' }
  else if (spike) { state = 'reports'; headline = 'Users report problems; the provider has not confirmed an issue' }
  else if (lvl === 'maintenance') { state = 'maintenance'; headline = 'Scheduled maintenance in progress' }
  else if (lvl === 'operational') { state = 'up'; headline = 'No problems detected' }
  else { state = 'unknown'; headline = 'Status unknown: the official feed could not be read' }
  if (spike && (state === 'problems' || state === 'down')) headline += ', and user reports are above normal'
  let note
  if (!enabled) note = 'User reports are not being collected yet, so this verdict uses the official status only.'
  else if (!crowd.enoughHistory) note = 'User reports are still building a baseline (' + crowd.historyHours + ' of ' + MIN_HISTORY_HOURS + ' hours collected), so they are shown but do not affect the verdict yet.'
  else if (spike) note = crowd.lastHour + ' reports in the last hour, against a normal rate of ' + (crowd.baselinePerHour ?? 0) + ' per hour over the past ' + Math.round(crowd.historyHours / 24 * 10) / 10 + ' days.'
  else note = 'User reports in the last hour (' + crowd.lastHour + ') are within the normal range for this service.'
  return { state, headline, note, spike: Boolean(spike), officialLevel: lvl, thresholds: { minReports: MIN_REPORTS, spikeRatio: SPIKE_RATIO, minHistoryHours: MIN_HISTORY_HOURS } }
}

// ---- official status cache: per-instance memory (60 s) plus Redis (60 s) ----
const memCache = new Map()
export async function officialCached(service) {
  const hit = memCache.get(service.slug)
  if (hit && hit.exp > Date.now()) return hit.v
  let v = null
  if (storeEnabled) {
    try { const raw = (await pipeline([['GET', 'ot:off:' + service.slug]]))[0]; if (raw) v = JSON.parse(raw) } catch {}
  }
  if (!v) {
    v = await fetchOfficial(service)
    if (storeEnabled && v.ok) { try { await pipeline([['SET', 'ot:off:' + service.slug, JSON.stringify(v), 'EX', 60]]) } catch {} }
  }
  memCache.set(service.slug, { v, exp: Date.now() + (v.ok ? 60_000 : 15_000) })
  return v
}
