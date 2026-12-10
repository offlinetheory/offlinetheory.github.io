// watch.js — data loading and filtering for THE WATCH, the advisory feed.
// The feed is a static JSON file built by scripts/build-watch.mjs from the
// CISA KEV catalog and NVD. The app fetches it at runtime, so loading,
// error, empty and stale states are real states of this page, not copy.

import { useCallback, useEffect, useState } from 'react'

export const WATCH_FEED_URL = `${import.meta.env.BASE_URL}watch/advisories.json`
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

/** Fetches a JSON feed. Returns { status, data, error, retry }. */
export function useWatchJson(url) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const load = useCallback(async () => {
    setState({ status: 'loading', data: null, error: null })
    try {
      const res = await fetch(url, { cache: 'no-store' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setState({ status: 'ready', data, error: null })
    } catch (e) {
      setState({ status: 'error', data: null, error: e })
    }
  }, [url])
  useEffect(() => { load() }, [load])
  return { ...state, retry: load }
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
