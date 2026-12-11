// watch.js — data loading and filtering for THE WATCH, the advisory feed.
// The feed is a static JSON file built by scripts/build-watch.mjs from the
// CISA KEV catalog and NVD. The app fetches it at runtime, so loading,
// error, empty and stale states are real states of this page, not copy.

import { useCallback, useEffect, useState } from 'react'

export const WATCH_FEED_URL = `${import.meta.env.BASE_URL}watch/advisories.json`
// Slim index of the same advisories (about 1/6 of the size), built next to
// advisories.json by scripts/watch-lite.mjs. The list page loads this first.
export const WATCH_LITE_URL = `${import.meta.env.BASE_URL}watch/advisories-lite.json`
export const DAILY_SIGNAL_URL = `${import.meta.env.BASE_URL}watch/daily-signal.json`

// The feed is rebuilt hourly. If the newest data is older than this, the
// page says so plainly and shows the last-updated time.
export const STALE_AFTER_MS = 25 * 60 * 60 * 1000

export function formatDate(iso) {
  if (!iso) return null
  const d = new Date(iso.length === 10 ? iso + 'T12:00:00' : iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function formatDateTime(iso) {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export function severityOf(a) {
  if (!a.cvss || typeof a.cvss.baseScore !== 'number') return 'Not scored'
  return a.cvss.baseSeverity || 'Not scored'
}

// Human label for an advisory's exploitation status. 'known-exploited' is
// reserved for CISA KEV members; 'exploited-reported' means the vendor has
// confirmed exploit attempts but the CVE is not in KEV yet.
export function exploitationLabel(a) {
  if (a.exploitationStatus === 'known-exploited') return 'Known exploited (CISA KEV)'
  if (a.exploitationStatus === 'exploited-reported') return 'Exploitation reported by vendor (not yet in CISA KEV)'
  return 'Exploitation status not stated'
}

export function severityRank(a) {
  const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, NONE: 4, 'Not scored': 5 }
  return order[severityOf(a)] ?? 5
}

export function isStale(generatedAt, now = Date.now()) {
  if (!generatedAt) return true
  const t = new Date(generatedAt).getTime()
  if (Number.isNaN(t)) return true
  return now - t > STALE_AFTER_MS
}

export function isDueSoon(a, now = Date.now()) {
  if (!a.dueDate) return false
  const diff = new Date(a.dueDate + 'T00:00:00Z').getTime() - now
  return diff >= -24 * 60 * 60 * 1000 && diff <= 7 * 24 * 60 * 60 * 1000
}

export function daysSince(iso, now = Date.now()) {
  if (!iso) return null
  const diff = now - new Date(iso + 'T00:00:00Z').getTime()
  if (Number.isNaN(diff)) return null
  return Math.floor(diff / (24 * 60 * 60 * 1000))
}

async function fetchJson(url) {
  // 'no-cache' lets the browser reuse its copy when the server says it has not
  // changed (a tiny 304 reply) but never shows an out-of-date feed.
  const res = await fetch(url, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

const isFeed = (data) => Boolean(data && Array.isArray(data.advisories))

// One shared request for the full feed, so the list page (when someone
// searches) and the detail pages never download the 3 MB file twice.
let fullFeedRequest = null
export function loadFullFeed() {
  if (!fullFeedRequest) {
    fullFeedRequest = fetchJson(WATCH_FEED_URL)
      .then((data) => {
        if (!isFeed(data)) throw new Error('Unexpected feed format')
        return data
      })
      .catch((e) => {
        fullFeedRequest = null
        throw e
      })
  }
  return fullFeedRequest
}

/** Fetches a JSON feed. Returns { status, data, error, retry }. */
export function useWatchJson(url) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const load = useCallback(async () => {
    setState({ status: 'loading', data: null, error: null })
    try {
      const data = await fetchJson(url)
      setState({ status: 'ready', data, error: null })
    } catch (e) {
      setState({ status: 'error', data: null, error: e })
    }
  }, [url])
  useEffect(() => { load() }, [load])
  return { ...state, retry: load }
}

/**
 * Feed for the list page. Loads the slim index first; if it is missing or
 * malformed, falls back to the full advisories.json so the page still works.
 * Returns { status, data, error, retry, isFull, full, loadFull }:
 *   data     the lite (or full, on fallback) feed: every advisory with the fields rows, stats and filters use
 *   full     the full feed once loaded (descriptions etc.), else null
 *   loadFull starts the background download of the full feed (safe to call repeatedly)
 */
export function useWatchListFeed() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null, isFull: false })
  const [full, setFull] = useState(null)
  const load = useCallback(async () => {
    setState({ status: 'loading', data: null, error: null, isFull: false })
    try {
      let data
      try {
        data = await fetchJson(WATCH_LITE_URL)
        if (!isFeed(data)) throw new Error('Unexpected lite feed format')
        setState({ status: 'ready', data, error: null, isFull: false })
      } catch {
        data = await loadFullFeed()
        setFull(data)
        setState({ status: 'ready', data, error: null, isFull: true })
      }
    } catch (e) {
      setState({ status: 'error', data: null, error: e, isFull: false })
    }
  }, [])
  useEffect(() => { load() }, [load])
  const loadFull = useCallback(() => {
    loadFullFeed().then(setFull, () => {})
  }, [])
  return { ...state, full, retry: load, loadFull }
}

const EMBEDDED_ID = 'watch-advisory'

/** The advisory pre-built into this page's HTML at build time, if it is the one asked for. */
function readEmbeddedAdvisory(cveId) {
  if (typeof document === 'undefined') return null
  const el = document.getElementById(EMBEDDED_ID)
  if (!el) return null
  try {
    const data = JSON.parse(el.textContent)
    const a = data?.advisory
    return a && a.cveId && a.cveId.toLowerCase() === (cveId || '').toLowerCase() ? data : null
  } catch {
    return null
  }
}

/**
 * One advisory for the detail page. Pages that were pre-built for search
 * engines carry their own copy of the advisory, so they open without any
 * download. Every other CVE reads the full feed, exactly as before.
 * Returns { status, advisory, generatedAt, error, retry }.
 */
export function useWatchAdvisory(cveId) {
  const [state, setState] = useState(() => {
    const embedded = readEmbeddedAdvisory(cveId)
    return embedded
      ? { status: 'ready', advisory: embedded.advisory, generatedAt: embedded.generatedAt, error: null }
      : { status: 'loading', advisory: null, generatedAt: null, error: null }
  })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const embedded = readEmbeddedAdvisory(cveId)
    if (embedded) {
      setState({ status: 'ready', advisory: embedded.advisory, generatedAt: embedded.generatedAt, error: null })
      return undefined
    }
    let cancelled = false
    setState({ status: 'loading', advisory: null, generatedAt: null, error: null })
    loadFullFeed().then(
      (feed) => {
        if (cancelled) return
        const advisory = feed.advisories.find((a) => a.cveId.toLowerCase() === (cveId || '').toLowerCase()) || null
        setState({ status: 'ready', advisory, generatedAt: feed.generatedAt, error: null })
      },
      (error) => {
        if (!cancelled) setState({ status: 'error', advisory: null, generatedAt: null, error })
      },
    )
    return () => { cancelled = true }
  }, [cveId, attempt])
  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, retry }
}

export function filterAdvisories(list, { q, vendor, severity, date, ransomwareOnly, sort }) {
  const query = (q || '').trim().toLowerCase()
  let out = list
  if (query) {
    out = out.filter((a) => [
      a.cveId, a.vendor, a.product, a.vulnerabilityName, a.description,
    ].filter(Boolean).join(' ').toLowerCase().includes(query))
  }
  if (vendor && vendor !== 'all') out = out.filter((a) => a.vendor === vendor)
  if (severity && severity !== 'all') out = out.filter((a) => severityOf(a) === severity)
  if (ransomwareOnly) out = out.filter((a) => a.knownRansomwareCampaignUse)
  if (date && date !== 'all') {
    const now = Date.now()
    if (date === 'due-soon') out = out.filter((a) => isDueSoon(a, now))
    else {
      const days = parseInt(date, 10)
      out = out.filter((a) => {
        const d = daysSince(a.dateAdded, now)
        return d !== null && d <= days
      })
    }
  }
  const sorted = [...out]
  if (sort === 'due') {
    sorted.sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999') || (b.dateAdded || '').localeCompare(a.dateAdded || ''))
  } else if (sort === 'cvss') {
    sorted.sort((a, b) => (b.cvss?.baseScore ?? -1) - (a.cvss?.baseScore ?? -1) || (b.dateAdded || '').localeCompare(a.dateAdded || ''))
  } else {
    sorted.sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || '') || a.cveId.localeCompare(b.cveId))
  }
  return sorted
}

export function vendorCounts(list) {
  const counts = new Map()
  for (const a of list) {
    if (!a.vendor) continue
    counts.set(a.vendor, (counts.get(a.vendor) || 0) + 1)
  }
  return [...counts.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))
}
