import test from 'node:test'
import assert from 'node:assert/strict'
import { buildRoutes, pickRoute, freshness, rankFromPairs } from '../src/pages/threatMapStream.js'

const types = [{ key: 'web' }, { key: 'ddos' }]
const resolve = (code) => ({ point: [code.charCodeAt(0), code.charCodeAt(1)], id: code })

test('types with their own pairs use them; others borrow all-attack pairs by share', () => {
  const interval = {
    typeShares: { web: 60, ddos: 40 },
    pairs: [{ o: 'CN', on: 'China', t: 'US', tn: 'United States', v: 10 }, { o: 'US', on: 'United States', t: 'CA', tn: 'Canada', v: 30 }],
    typePairs: { web: [], ddos: [{ o: 'ID', on: 'Indonesia', t: 'US', tn: 'United States', v: 5 }] },
  }
  const { routes, byMixTypes } = buildRoutes(interval, types, resolve)
  assert.deepEqual(byMixTypes, ['web'])
  const web = routes.filter((r) => r.type === 'web')
  assert.equal(web.length, 2)
  assert.ok(Math.abs(web.reduce((s, r) => s + r.w, 0) - 60) < 1e-9)
  const ddos = routes.filter((r) => r.type === 'ddos')
  assert.equal(ddos.length, 1)
  assert.equal(ddos[0].w, 40)
})

test('pickRoute respects the active filters', () => {
  const routes = [{ type: 'web', w: 1 }, { type: 'ddos', w: 1 }]
  assert.equal(pickRoute(routes, { web: false, ddos: true }, () => 0.99).type, 'ddos')
  assert.equal(pickRoute(routes, { web: false, ddos: false }), null)
})

test('freshness windows', () => {
  const now = Date.parse('2026-11-28T12:00:00Z')
  assert.equal(freshness('2026-11-28T11:30:00Z', now), 'LIVE')
  assert.equal(freshness('2026-11-28T10:00:00Z', now), 'RECENT')
  assert.equal(freshness('2026-11-28T06:00:00Z', now), 'STALE')
  assert.equal(freshness(null, now), 'OFFLINE')
})

test('rankFromPairs sums by side', () => {
  const rows = rankFromPairs([{ o: 'CN', on: 'China', t: 'US', tn: 'US', v: 2 }, { o: 'CN', on: 'China', t: 'CA', tn: 'CA', v: 3 }], 'origin')
  assert.deepEqual(rows, [{ code: 'CN', name: 'China', v: 5 }])
})

import { squarify } from '../src/pages/threatMapStream.js'
test('squarify fills the box', () => {
  const rects = squarify([{ value: 6 }, { value: 6 }, { value: 4 }, { value: 3 }, { value: 2 }, { value: 2 }, { value: 1 }], 600, 400)
  assert.equal(rects.length, 7)
  const area = rects.reduce((s, r) => s + r.w * r.h, 0)
  assert.ok(Math.abs(area - 240000) < 1e-6)
  for (const r of rects) assert.ok(r.x >= -1e-9 && r.y >= -1e-9 && r.x + r.w <= 600 + 1e-6 && r.y + r.h <= 400 + 1e-6)
})
