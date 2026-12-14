// POST /api/report {service, category} — record one "I have an issue too" report.
// Limits per hashed IP: one report per service every 10 minutes, 20 per hour overall.
import { getStatusService, REPORT_CATEGORY_IDS } from '../lib/services.js'
import { json, preflight, handle, readJson, clientKey, originAllowed } from '../lib/http.js'
import { pipeline, storeEnabled } from '../lib/store.js'
import { recordReport, crowdSummary } from '../lib/crowd.js'

export const OPTIONS = preflight
export const POST = handle(async (req) => {
  if (!originAllowed(req)) return json(req, { error: 'Origin not allowed' }, 403)
  if (!storeEnabled) return json(req, { error: 'Reports are not being collected yet' }, 503)
  const body = await readJson(req, 1000)
  const service = getStatusService(String(body.service || ''))
  if (!service) return json(req, { error: 'Unknown service' }, 400)
  const category = String(body.category || '')
  if (!REPORT_CATEGORY_IDS.includes(category)) return json(req, { error: 'Pick a problem type' }, 400)
  const who = clientKey(req)
  const hour = Math.floor(Date.now() / 3600000)
  const [first, hourly] = await pipeline([
    ['SET', 'ot:rl:rep:' + service.slug + ':' + who, '1', 'EX', 600, 'NX'],
    ['INCR', 'ot:rl:rh:' + who + ':' + hour],
    ['EXPIRE', 'ot:rl:rh:' + who + ':' + hour, 3600],
  ])
  if (first !== 'OK') return json(req, { error: 'You already reported a problem with ' + service.name + ' in the last 10 minutes. Thanks.' }, 429)
  if (hourly > 20) return json(req, { error: 'Too many reports from your network. Try again later.' }, 429)
  await recordReport(service.slug, category)
  const sum = await crowdSummary([service.slug])
  return json(req, { ok: true, lastHour: sum?.services?.[service.slug]?.lastHour ?? null })
})
