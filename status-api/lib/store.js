// Storage: Upstash Redis over its REST API (provisioned through the Vercel
// Marketplace, which injects KV_REST_API_URL / KV_REST_API_TOKEN or the
// UPSTASH_REDIS_REST_* names). No SDK needed: commands go over fetch.
// A small in-memory store exists only for local development and tests
// (STORE=memory) and is refused when running on Vercel.

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
const useMemory = process.env.STORE === 'memory' && !process.env.VERCEL

export const storeEnabled = Boolean((url && token) || useMemory)
export const storeKind = url && token ? 'upstash-redis' : useMemory ? 'memory (local test only)' : 'none'

/** Run several Redis commands in one round trip. Returns an array of results. */
export async function pipeline(commands) {
  if (!commands.length) return []
  if (url && token) {
    const res = await fetch(url.replace(/\/$/, '') + '/pipeline', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error('Store returned ' + res.status)
    const out = await res.json()
    return out.map((r) => { if (r.error) throw new Error('Store error: ' + r.error); return r.result })
  }
  if (useMemory) return commands.map((c) => mem(c))
  throw new Error('Store not configured')
}
export const cmd = async (...c) => (await pipeline([c]))[0]

// ---- in-memory Redis subset (local only) ----
const M = new Map() // key -> { v, exp }
const live = (k) => { const e = M.get(k); if (!e) return null; if (e.exp && e.exp <= Date.now()) { M.delete(k); return null } return e }
const upper = (a) => a.map((s) => String(s).toUpperCase())
function globRe(pattern) {
  let out = '^'
  for (const ch of String(pattern)) out += ch === '*' ? '.*' : /[\w:-]/.test(ch) ? ch : '\\' + ch
  return new RegExp(out + '$')
}
function mem([op, ...a]) {
  op = String(op).toUpperCase()
  const k = a[0]
  switch (op) {
    case 'GET': return live(k)?.v ?? null
    case 'MGET': return a.map((x) => { const e = live(x); return e ? e.v : null })
    case 'SET': {
      const u = upper(a)
      const exI = u.indexOf('EX')
      if (u.includes('NX') && live(k)) return null
      M.set(k, { v: String(a[1]), exp: exI > 0 ? Date.now() + Number(a[exI + 1]) * 1000 : 0 })
      return 'OK'
    }
    case 'INCR': { const e = live(k) || { v: '0', exp: 0 }; e.v = String(Number(e.v) + 1); M.set(k, e); return Number(e.v) }
    case 'EXPIRE': { const e = live(k); if (!e) return 0; e.exp = Date.now() + Number(a[1]) * 1000; return 1 }
    case 'DEL': { let n = 0; for (const x of a) if (M.delete(x)) n++; return n }
    case 'HINCRBY': { const e = live(k) || { v: {}, exp: 0 }; e.v[a[1]] = (e.v[a[1]] || 0) + Number(a[2]); M.set(k, e); return e.v[a[1]] }
    case 'HGETALL': { const e = live(k); if (!e) return []; return Object.entries(e.v).flatMap(([f, v]) => [f, String(v)]) }
    case 'HDEL': { const e = live(k); if (!e) return 0; let n = 0; for (const f of a.slice(1)) if (f in e.v) { delete e.v[f]; n++ } return n }
    case 'LPUSH': { const e = live(k) || { v: [], exp: 0 }; for (const x of a.slice(1)) e.v.unshift(String(x)); M.set(k, e); return e.v.length }
    case 'LTRIM': { const e = live(k); if (e) e.v = e.v.slice(Number(a[1]), Number(a[2]) + 1); return 'OK' }
    case 'LRANGE': { const e = live(k); if (!e) return []; const end = Number(a[2]); return e.v.slice(Number(a[1]), end < 0 ? undefined : end + 1) }
    case 'LREM': { const e = live(k); if (!e) return 0; const before = e.v.length; e.v = e.v.filter((x) => x !== String(a[2])); return before - e.v.length }
    case 'SADD': { const e = live(k) || { v: new Set(), exp: 0 }; let n = 0; for (const x of a.slice(1)) if (!e.v.has(String(x))) { e.v.add(String(x)); n++ } M.set(k, e); return n }
    case 'SCARD': return live(k)?.v.size ?? 0
    case 'SCAN': {
      const u = upper(a)
      const mi = u.indexOf('MATCH')
      const re = globRe(mi > 0 ? a[mi + 1] : '*')
      return ['0', [...M.keys()].filter((x) => live(x) && re.test(x))]
    }
    default: throw new Error('memory store: unsupported ' + op)
  }
}
