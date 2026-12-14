// GET /api/health — configuration check without secrets.
import { json, preflight } from '../lib/http.js'
import { storeEnabled, storeKind } from '../lib/store.js'

export const OPTIONS = preflight
export function GET(req) {
  return json(req, { ok: true, store: storeKind, crowdEnabled: storeEnabled, ipSaltSet: Boolean(process.env.IP_SALT), time: new Date().toISOString() })
}
