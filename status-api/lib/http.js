// Shared HTTP helpers: CORS restricted to the Offline Theory site (and
// localhost for development), JSON responses, body parsing with a size cap,
// and privacy-preserving client keys (salted hash of the IP, rotated daily;
// the raw IP is never stored or logged).
import { createHash } from 'node:crypto'

const DEFAULT_ORIGINS = ['https://offlinetheory.github.io']
const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
const ORIGINS = allowed.length ? allowed : DEFAULT_ORIGINS
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/

export function allowOrigin(origin) {
  if (!origin) return null
  if (ORIGINS.includes(origin)) return origin
  if (LOCAL.test(origin)) return origin
  return null
}

function corsHeaders(req) {
  const o = allowOrigin(req.headers.get('origin'))
  const h = { vary: 'Origin' }
  if (o) {
    h['access-control-allow-origin'] = o
    h['access-control-allow-methods'] = 'GET, POST, OPTIONS'
    h['access-control-allow-headers'] = 'content-type'
    h['access-control-max-age'] = '600'
  }
  return h
}

export function json(req, data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-content-type-options': 'nosniff',
      'cache-control': 'no-store',
      ...corsHeaders(req),
      ...extra,
    },
  })
}

export const preflight = (req) => new Response(null, { status: 204, headers: corsHeaders(req) })

/** Browser writes must come from an allowed origin. */
export function originAllowed(req) {
  return Boolean(allowOrigin(req.headers.get('origin')))
}

export async function readJson(req, max = 4000) {
  const text = await req.text()
  if (text.length > max) throw Object.assign(new Error('Request too large'), { status: 413 })
  try { return JSON.parse(text || '{}') } catch { throw Object.assign(new Error('Invalid JSON'), { status: 400 }) }
}

function clientIp(req) {
  const xff = req.headers.get('x-forwarded-for') || ''
  return (xff.split(',')[0] || req.headers.get('x-real-ip') || 'unknown').trim()
}

/** Salted, daily-rotating hash of the client IP. Used only as a rate-limit key with a short TTL. */
export function clientKey(req) {
  const salt = process.env.IP_SALT || ''
  if (!salt && process.env.VERCEL) throw Object.assign(new Error('Server not configured'), { status: 503 })
  const day = new Date().toISOString().slice(0, 10)
  return createHash('sha256').update(salt + '|' + day + '|' + clientIp(req)).digest('hex').slice(0, 24)
}

export function handle(fn) {
  return async (req) => {
    try { return await fn(req) } catch (e) {
      const status = e.status || 500
      if (status >= 500) console.error('status-api error', e?.message)
      return json(req, { error: e.status ? e.message : 'Server error' }, status)
    }
  }
}
