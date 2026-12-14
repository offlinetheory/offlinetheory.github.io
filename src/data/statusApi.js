// Data access for the status tracker. All numbers shown on the pages come
// from these API responses; nothing is filled in on the client.
import { useCallback, useEffect, useRef, useState } from 'react'
import { STATUS_API_URL } from './statusConfig.js'

async function request(path, options) {
  const res = await fetch(STATUS_API_URL + path, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options?.headers || {}) },
    credentials: 'omit',
  })
  let data = null
  try { data = await res.json() } catch { data = null }
  if (!res.ok) throw Object.assign(new Error(data?.error || 'Request failed (' + res.status + ')'), { status: res.status })
  return data
}

/** Polls an API path. Keeps the last good data if a refresh fails. */
function usePoll(path, intervalMs = 60000) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const alive = useRef(true)
  const load = useCallback(async () => {
    try {
      const data = await request(path)
      if (alive.current) setState({ status: 'ready', data, error: null })
    } catch (error) {
      if (alive.current) setState((s) => (s.data ? { ...s, error } : { status: 'error', data: null, error }))
    }
  }, [path])
  useEffect(() => {
    alive.current = true
    setState({ status: 'loading', data: null, error: null })
    load()
    const id = setInterval(() => { if (document.visibilityState === 'visible') load() }, intervalMs)
    return () => { alive.current = false; clearInterval(id) }
  }, [load, intervalMs])
  return { ...state, reload: load }
}

export const useStatusIndex = () => usePoll('/api/services', 60000)
export const useServiceStatus = (slug) => usePoll('/api/status?service=' + encodeURIComponent(slug), 60000)
export const useComments = (slug) => usePoll('/api/comments?service=' + encodeURIComponent(slug), 45000)

export const sendReport = (service, category) => request('/api/report', { method: 'POST', body: JSON.stringify({ service, category }) })
export const sendComment = (service, name, text, website) => request('/api/comments', { method: 'POST', body: JSON.stringify({ service, name, text, website }) })
export const sendFlag = (service, id) => request('/api/flag', { method: 'POST', body: JSON.stringify({ service, id }) })

export function timeAgo(iso) {
  const t = Date.parse(iso)
  if (!Number.isFinite(t)) return ''
  const s = Math.max(0, Math.round((Date.now() - t) / 1000))
  if (s < 60) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return m + ' min ago'
  const h = Math.round(m / 60)
  if (h < 48) return h + ' h ago'
  return Math.round(h / 24) + ' days ago'
}

export function formatWhen(iso) {
  const t = Date.parse(iso)
  if (!Number.isFinite(t)) return ''
  return new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })
}
