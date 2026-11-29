// Pure helpers for the threat-map arc stream. No randomness or DOM here
// except where a random source is passed in, so they can be unit-tested.

export const FRESH_LIVE_MS = 45 * 60 * 1000
export const FRESH_RECENT_MS = 3 * 60 * 60 * 1000

export function freshness(fetchedAt, now = Date.now()) {
  const t = Date.parse(fetchedAt || '')
  if (!Number.isFinite(t)) return 'OFFLINE'
  const age = Math.max(0, now - t)
  if (age <= FRESH_LIVE_MS) return 'LIVE'
  if (age <= FRESH_RECENT_MS) return 'RECENT'
  return 'STALE'
}

/**
 * Turn one interval's Cloudflare data into weighted routes.
 * - A type with its own country-pair list uses it directly.
 * - A type without one borrows the all-attack pair list, weighted by that
 *   type's share of the mix ("byMix"), so its arcs are a proportional
 *   visualization rather than a per-type route claim.
 * Weights are relative: type share (%) x pair share within the list.
 */
export function buildRoutes(interval, types, resolve) {
  if (!interval) return { routes: [], byMixTypes: [] }
  const shares = interval.typeShares || {}
  const allPairs = interval.pairs || []
  const routes = []
  const byMixTypes = []
  for (const type of types) {
    const own = interval.typePairs?.[type.key]
    const share = Number(shares[type.key])
    if (!(share > 0)) continue
    const list = own && own.length ? own : allPairs
    if (!(own && own.length)) byMixTypes.push(type.key)
    const total = list.reduce((sum, p) => sum + (Number(p.v) || 0), 0)
    if (!total) continue
    for (const pair of list) {
      const from = resolve(pair.o, pair.on)
      const to = resolve(pair.t, pair.tn)
      if (!from || !to) continue
      routes.push({
        type: type.key,
        o: pair.o, on: pair.on, t: pair.t, tn: pair.tn,
        from: from.point, to: to.point,
        originId: from.id, targetId: to.id,
        w: share * ((Number(pair.v) || 0) / total),
        byMix: !(own && own.length),
      })
    }
  }
  return { routes, byMixTypes }
}

/** Weighted pick. typeWeights optionally overrides each type's share (replay). */
export function pickRoute(routes, active, rand = Math.random, typeWeights = null, shares = null) {
  let total = 0
  const weights = routes.map((r) => {
    if (!active[r.type]) return 0
    let w = r.w
    if (typeWeights && shares && shares[r.type] > 0) w = (r.w / shares[r.type]) * (typeWeights[r.type] || 0)
    total += w
    return w
  })
  if (!(total > 0)) return null
  let x = rand() * total
  for (let i = 0; i < routes.length; i += 1) {
    x -= weights[i]
    if (x <= 0 && weights[i] > 0) return routes[i]
  }
  return routes.findLast((r, i) => weights[i] > 0) || null
}

/** Quadratic arc between two map points, lifted "up" the screen. */
export function arcControl(from, to, liftRatio = 0.32) {
  const mx = (from[0] + to[0]) / 2
  const my = (from[1] + to[1]) / 2
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const dist = Math.hypot(dx, dy)
  let nx = -dy / (dist || 1)
  let ny = dx / (dist || 1)
  if (ny > 0) { nx = -nx; ny = -ny }
  const lift = Math.min(160, dist * liftRatio)
  return [mx + nx * lift, my + ny * lift]
}

export function bezier(p0, c, p1, t) {
  const u = 1 - t
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]
}

/** Sum a pair list into a ranked country list (fallback for top lists). */
export function rankFromPairs(pairs, side, limit = 5) {
  const totals = new Map()
  for (const p of pairs || []) {
    const code = side === 'origin' ? p.o : p.t
    const name = side === 'origin' ? p.on : p.tn
    const cur = totals.get(code) || { code, name, v: 0 }
    cur.v += Number(p.v) || 0
    totals.set(code, cur)
  }
  return [...totals.values()].sort((a, b) => b.v - a.v).slice(0, limit)
}

/**
 * Squarified treemap layout (Bruls et al.) for the port mosaic.
 * items: [{ value, ... }] sorted descending. Returns [{ ...item, x, y, w, h }].
 */
export function squarify(items, width, height) {
  const total = items.reduce((s, i) => s + i.value, 0)
  if (!total || !width || !height) return []
  const scale = (width * height) / total
  const nodes = items.map((i) => ({ ...i, area: i.value * scale }))
  const out = []
  let x = 0
  let y = 0
  let w = width
  let h = height
  let row = []
  const worst = (r, side) => {
    const s = r.reduce((a, n) => a + n.area, 0)
    const max = Math.max(...r.map((n) => n.area))
    const min = Math.min(...r.map((n) => n.area))
    return Math.max((side * side * max) / (s * s), (s * s) / (side * side * min))
  }
  const layoutRow = (r) => {
    const s = r.reduce((a, n) => a + n.area, 0)
    if (w >= h) {
      const rw = s / h
      let yy = y
      for (const n of r) { const nh = n.area / rw; out.push({ ...n, x, y: yy, w: rw, h: nh }); yy += nh }
      x += rw; w -= rw
    } else {
      const rh = s / w
      let xx = x
      for (const n of r) { const nw = n.area / rh; out.push({ ...n, x: xx, y, w: nw, h: rh }); xx += nw }
      y += rh; h -= rh
    }
  }
  for (const node of nodes) {
    const side = Math.min(w, h)
    if (row.length === 0 || worst([...row, node], side) <= worst(row, side)) {
      row.push(node)
    } else {
      layoutRow(row)
      row = [node]
    }
  }
  if (row.length) layoutRow(row)
  return out
}
