// POST /api/admin — maintenance, protected by the ADMIN_TOKEN environment
// variable (Authorization: Bearer <token>). Actions:
//   { action: 'deleteComment', service, id }   remove one comment
//   { action: 'purgeService', service }         remove all reports and comments for a service
// Not reachable from browsers (no CORS headers are added for it).
import { getStatusService } from '../lib/services.js'
import { handle, readJson } from '../lib/http.js'
import { pipeline, storeEnabled } from '../lib/store.js'
import { timingSafeEqual } from 'node:crypto'

const out = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

function authorized(req) {
  const t = process.env.ADMIN_TOKEN || ''
  const got = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (t.length < 24 || got.length !== t.length) return false
  return timingSafeEqual(Buffer.from(got), Buffer.from(t))
}

async function scanDelete(pattern) {
  let cursor = '0', n = 0
  do {
    const [[next, keys]] = await pipeline([['SCAN', cursor, 'MATCH', pattern, 'COUNT', 500]])
    cursor = String(next)
    if (keys.length) n += (await pipeline([['DEL', ...keys]]))[0]
  } while (cursor !== '0')
  return n
}

export const POST = handle(async (req) => {
  if (!authorized(req)) return out({ error: 'Unauthorized' }, 401)
  if (!storeEnabled) return out({ error: 'Store not configured' }, 503)
  const body = await readJson(req, 1000)
  const service = getStatusService(String(body.service || ''))
  if (!service) return out({ error: 'Unknown service' }, 400)
  if (body.action === 'deleteComment') {
    const raw = (await pipeline([['LRANGE', 'ot:c:' + service.slug, 0, -1]]))[0] || []
    const match = raw.find((s) => { try { return JSON.parse(s).id === body.id } catch { return false } })
    if (!match) return out({ ok: true, deleted: 0 })
    const [n] = await pipeline([['LREM', 'ot:c:' + service.slug, 0, match], ['HDEL', 'ot:cf:' + service.slug, String(body.id)], ['DEL', 'ot:cfw:' + body.id]])
    return out({ ok: true, deleted: n })
  }
  if (body.action === 'purgeService') {
    const s = service.slug
    let n = 0
    for (const p of ['ot:r:m:' + s + ':*', 'ot:r:q:' + s + ':*', 'ot:r:h:' + s + ':*', 'ot:r:c:' + s + ':*', 'ot:rl:rep:' + s + ':*']) n += await scanDelete(p)
    const raw = (await pipeline([['LRANGE', 'ot:c:' + s, 0, -1]]))[0] || []
    const ids = raw.map((x) => { try { return JSON.parse(x).id } catch { return null } }).filter(Boolean)
    if (ids.length) n += (await pipeline([['DEL', ...ids.map((id) => 'ot:cfw:' + id)]]))[0]
    n += (await pipeline([['DEL', 'ot:c:' + s, 'ot:cf:' + s]]))[0]
    return out({ ok: true, deletedKeys: n })
  }
  if (body.action === 'resetBaselineStart') {
    // Restart the baseline clock, e.g. after test traffic before launch.
    await pipeline([['DEL', 'ot:meta:started']])
    return out({ ok: true })
  }
  return out({ error: 'Unknown action' }, 400)
})
