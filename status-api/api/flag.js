// POST /api/flag {service, id} — flag a comment. Each hashed IP counts once per
// comment; a comment is hidden automatically once it reaches FLAG_LIMIT flags.
import { getStatusService } from '../lib/services.js'
import { json, preflight, handle, readJson, clientKey, originAllowed } from '../lib/http.js'
import { pipeline, storeEnabled } from '../lib/store.js'
import { FLAG_LIMIT } from './comments.js'

export const OPTIONS = preflight
export const POST = handle(async (req) => {
  if (!originAllowed(req)) return json(req, { error: 'Origin not allowed' }, 403)
  if (!storeEnabled) return json(req, { error: 'Comments are not open yet' }, 503)
  const body = await readJson(req, 500)
  const service = getStatusService(String(body.service || ''))
  const id = String(body.id || '')
  if (!service || !/^[0-9a-f-]{36}$/.test(id)) return json(req, { error: 'Unknown comment' }, 400)
  const who = clientKey(req)
  const hour = Math.floor(Date.now() / 3600000)
  const [n] = await pipeline([['INCR', 'ot:rl:fl:' + who + ':' + hour], ['EXPIRE', 'ot:rl:fl:' + who + ':' + hour, 3600]])
  if (n > 20) return json(req, { error: 'Too many flags. Try again later.' }, 429)
  const [added] = await pipeline([['SADD', 'ot:cfw:' + id, who], ['EXPIRE', 'ot:cfw:' + id, 30 * 86400]])
  let count = null
  if (added === 1) count = (await pipeline([['HINCRBY', 'ot:cf:' + service.slug, id, 1]]))[0]
  return json(req, { ok: true, hidden: count != null && count >= FLAG_LIMIT })
})
