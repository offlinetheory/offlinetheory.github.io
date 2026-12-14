// GET  /api/comments?service=<slug> — latest visible comments (hidden after 3 flags).
// POST /api/comments {service, name?, text} — add a comment.
// Limits per hashed IP: 3 comments per 10 minutes, 20 per day. Links,
// email addresses, profanity and HTML are rejected or stripped.
import { getStatusService } from '../lib/services.js'
import { json, preflight, handle, readJson, clientKey, originAllowed } from '../lib/http.js'
import { pipeline, storeEnabled } from '../lib/store.js'
import { cleanText, checkText, LIMITS } from '../lib/moderation.js'
import { randomUUID } from 'node:crypto'

export const FLAG_LIMIT = Number(process.env.FLAG_LIMIT || 3)
const KEEP = 200

export const OPTIONS = preflight

export const GET = handle(async (req) => {
  const service = getStatusService(new URL(req.url).searchParams.get('service') || '')
  if (!service) return json(req, { error: 'Unknown service' }, 404)
  if (!storeEnabled) return json(req, { enabled: false, comments: [] })
  const [raw, flags] = await pipeline([
    ['LRANGE', 'ot:c:' + service.slug, 0, 99],
    ['HGETALL', 'ot:cf:' + service.slug],
  ])
  const f = {}
  for (let i = 0; i < (flags || []).length; i += 2) f[flags[i]] = Number(flags[i + 1])
  const comments = (raw || []).map((s) => { try { return JSON.parse(s) } catch { return null } })
    .filter((c) => c && (f[c.id] || 0) < FLAG_LIMIT)
    .slice(0, 50)
    .map((c) => ({ id: c.id, name: c.name, text: c.text, at: c.at }))
  return json(req, { enabled: true, comments })
})

export const POST = handle(async (req) => {
  if (!originAllowed(req)) return json(req, { error: 'Origin not allowed' }, 403)
  if (!storeEnabled) return json(req, { error: 'Comments are not open yet' }, 503)
  const body = await readJson(req, 3000)
  const service = getStatusService(String(body.service || ''))
  if (!service) return json(req, { error: 'Unknown service' }, 400)
  if (body.website) return json(req, { error: 'Rejected' }, 400) // honeypot field, hidden from people
  const name = cleanText(body.name, LIMITS.nameMax) || 'Anonymous'
  const text = cleanText(body.text, LIMITS.textMax + 1)
  if (text.length < LIMITS.textMin) return json(req, { error: 'Write at least a few words.' }, 400)
  if (text.length > LIMITS.textMax) return json(req, { error: 'Keep comments under ' + LIMITS.textMax + ' characters.' }, 400)
  const problem = checkText(text) || checkText(name)
  if (problem) return json(req, { error: problem }, 422)
  const who = clientKey(req)
  const slot = Math.floor(Date.now() / 600000), day = new Date().toISOString().slice(0, 10)
  const [n10, , nDay] = await pipeline([
    ['INCR', 'ot:rl:c10:' + who + ':' + slot], ['EXPIRE', 'ot:rl:c10:' + who + ':' + slot, 600],
    ['INCR', 'ot:rl:cd:' + who + ':' + day],
  ])
  await pipeline([['EXPIRE', 'ot:rl:cd:' + who + ':' + day, 86400]])
  if (n10 > 3 || nDay > 20) return json(req, { error: 'You are commenting too quickly. Try again later.' }, 429)
  const comment = { id: randomUUID(), name, text, at: new Date().toISOString() }
  await pipeline([
    ['LPUSH', 'ot:c:' + service.slug, JSON.stringify(comment)],
    ['LTRIM', 'ot:c:' + service.slug, 0, KEEP - 1],
  ])
  return json(req, { ok: true, comment }, 201)
})
