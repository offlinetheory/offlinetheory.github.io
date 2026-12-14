// GET /api/status?service=<slug> — official status, crowd counts and verdict for one service.
import { getStatusService } from '../lib/services.js'
import { json, preflight, handle } from '../lib/http.js'
import { crowdDetail, officialCached, verdict } from '../lib/crowd.js'

export const OPTIONS = preflight
export const GET = handle(async (req) => {
  const slug = new URL(req.url).searchParams.get('service') || ''
  const service = getStatusService(slug)
  if (!service) return json(req, { error: 'Unknown service' }, 404)
  const [official, crowd] = await Promise.all([
    officialCached(service),
    crowdDetail(slug).catch(() => ({ enabled: false, error: 'Report counts are temporarily unavailable' })),
  ])
  return json(req, {
    service: { slug: service.slug, name: service.name, statusUrl: service.statusUrl },
    official,
    crowd,
    verdict: verdict(official, crowd.enabled ? crowd : null),
    generatedAt: new Date().toISOString(),
  })
})
