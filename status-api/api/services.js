// GET /api/services — every tracked service with its official level, last-hour
// report count and verdict, for the index and the "problems right now" ranking.
import { STATUS_SERVICES, STATUS_SLUGS } from '../lib/services.js'
import { json, preflight, handle } from '../lib/http.js'
import { crowdSummary, officialCached, verdict } from '../lib/crowd.js'
import { storeEnabled } from '../lib/store.js'

export const OPTIONS = preflight
export const GET = handle(async (req) => {
  const [officials, crowd] = await Promise.all([
    Promise.all(STATUS_SERVICES.map((s) => officialCached(s))),
    crowdSummary(STATUS_SLUGS).catch(() => null),
  ])
  const services = STATUS_SERVICES.map((s, i) => {
    const o = officials[i]
    const c = crowd?.services?.[s.slug] || null
    return {
      slug: s.slug, name: s.name, category: s.category,
      official: { ok: o.ok, level: o.level, label: o.label, activeIncidents: o.activeIncidents, fetchedAt: o.fetchedAt },
      crowd: c,
      verdict: verdict(o, c),
    }
  })
  return json(req, { services, crowdEnabled: Boolean(storeEnabled && crowd), crowdSince: crowd?.since || null, generatedAt: new Date().toISOString() })
})
