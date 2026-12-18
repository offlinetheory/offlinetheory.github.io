import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from '../components/SlashLink.jsx'
import { geoBounds, geoCentroid, geoContains, geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { useMeta } from '../hooks/useMeta.js'
import { THREAT_MAP_SOCIAL } from '../data/seo.js'
import InfoBar from '../components/InfoBar.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { articlesInSection } from '../data/articles.js'
import { ISO_NUMERIC, SMALL_PLACES } from './threatMapCountries.js'
import { arcControl, bezier, buildRoutes, freshness, pickRoute, rankFromPairs, squarify } from './threatMapStream.js'
import './ThreatMap.css'

/**
 * LIVE CYBER THREAT MAP — a full-screen live attack map in the site's
 * black-and-white theme. A zoomable, pannable Mercator map with a fine
 * grid; a dense stream of thin attack lines that grow from origin to
 * target and fade; target countries filling in the attack type's gray;
 * attack-type checkboxes, threat alerts and share links on the left; a
 * statistics rail on the right; a live timeline and link row along the
 * bottom. On phones: Filter attacks, Timeline and Data sheets.
 *
 * Data honesty: every number comes from published aggregates —
 * Cloudflare Radar Layer 7 attack shares (country pairs, top locations,
 * attack-type mix, relative volume over time), SANS DShield, CISA KEV and
 * NIST NVD — fetched at build time and refreshed every 30 minutes. The
 * lines are a visualization paced by those shares, not individual
 * attacks, and the page says so.
 */

const BASE = import.meta.env.BASE_URL
const MAP_URL = `${BASE}data/threat-map.json`
const TIMELINE_URL = `${BASE}data/threat-timeline.json`
const POLL_MS = 5 * 60 * 1000
const WORLD_W = 1200
const RAIL_W = 294
const TL_H = 156
const PAGE_URL = 'https://offlinetheory.github.io/threat-map/'

// Grays stand in for Radware-style type colors; line style separates them too.
const TYPE_STYLE = {
  web: { stroke: '255,255,255', fill: '#E8E8E8', width: 1, dash: [] },
  ddos: { stroke: '214,214,214', fill: '#B8B8B8', width: 1.5, dash: [] },
  bots: { stroke: '170,170,170', fill: '#8F8F8F', width: 1, dash: [5, 4] },
  blocked: { stroke: '140,140,140', fill: '#6E6E6E', width: 1.1, dash: [1.4, 3] },
  api: { stroke: '196,196,196', fill: '#A3A3A3', width: 1, dash: [8, 3, 2, 3] },
}
const SCANNERS = { key: 'scanners', label: 'Scanners', note: 'Top reported scanning sources from SANS DShield sensors. Sources only — DShield publishes no targets.' }

const PROJECTION = geoMercator().scale(WORLD_W / (2 * Math.PI)).translate([WORLD_W / 2, WORLD_W / 2])
const PATH = geoPath(PROJECTION)
const SAMPLE_BOX = { US: [[-124, 26], [-68, 48]], RU: [[30, 46], [135, 68]], CA: [[-125, 44], [-60, 58]], CN: [[80, 22], [122, 45]], AU: [[115, -38], [152, -18]], BR: [[-60, -30], [-36, -3]], NO: [[5, 58], [12, 64]], FR: [[-2, 43], [7, 50]] }

function flagEmoji(code) {
  if (!code || code.length !== 2) return ''
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
}

function fmtLocal(iso, opts = {}) {
  const t = Date.parse(iso || '')
  if (!Number.isFinite(t)) return '—'
  return new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short', ...opts })
}

function fmtTick(iso, agg) {
  const d = new Date(iso)
  if (agg === '1d') return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  if (agg === '1h') return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false })
}

async function getJson(url) {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

function useIsMobile() {
  const query = '(max-width: 900px)'
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMobile(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile
}

function useWorld() {
  const [world, setWorld] = useState(null)
  useEffect(() => {
    let alive = true
    import('world-atlas/countries-50m.json').then((mod) => {
      if (!alive) return
      const topo = mod.default || mod
      const features = feature(topo, topo.objects.countries).features.filter((f) => String(f.id) !== '010')
      const byId = new Map(features.map((f) => [String(f.id), f]))
      const paths = features.map((f) => ({ id: String(f.id), name: f.properties?.name || '', d: PATH(f) || '' }))
      setWorld({ features, byId, paths })
    })
    return () => { alive = false }
  }, [])
  return world
}

function RankList({ rows, unit = '%', empty }) {
  if (!rows || rows.length === 0) return <p className="tm__empty">{empty}</p>
  const max = Math.max(...rows.map((r) => r.v), 0.0001)
  return (
    <ol className="tm__rank">
      {rows.map((r) => (
        <li key={r.key || r.code || r.name} className="tm__rank-row">
          <span className="tm__rank-bar" style={{ width: `max(54px, ${((r.v / max) * 58).toFixed(1)}%)` }} aria-hidden="true" />
          <span className="tm__rank-name">
            {r.code && <span className="tm__flag" aria-hidden="true">{flagEmoji(r.code)}</span>}
            <span className="tm__rank-text">{r.name}</span>
          </span>
          <span className="tm__rank-val">{unit === '%' ? `${r.v >= 10 ? Math.round(r.v) : r.v.toFixed(1)} %` : r.v.toLocaleString('en-US')}</span>
        </li>
      ))}
    </ol>
  )
}

function PortMosaic({ ports }) {
  const W = 262
  const H = 150
  const rects = useMemo(() => squarify((ports || []).slice(0, 10).map((p) => ({ ...p, value: p.records || 1 })), W, H), [ports])
  if (!rects.length) return <p className="tm__empty">No DShield port data.</p>
  return (
    <div className="tm__mosaic" style={{ width: W, height: H }}>
      {rects.map((r) => {
        const size = Math.max(9, Math.min(r.h * 0.72, (r.w / String(r.port).length) * 1.55, 46))
        const vertical = r.h > r.w * 1.6 && r.w < 30
        return (
          <span key={r.port} className="tm__tile" title={`Port ${r.port}: ${r.records?.toLocaleString('en-US')} reports`}
            style={{ left: r.x, top: r.y, width: r.w, height: r.h, fontSize: vertical ? Math.min(r.w * 0.7, r.h / String(r.port).length * 1.5) : size }}>
            <span className={vertical ? 'tm__tile-v' : undefined}>{r.port}</span>
          </span>
        )
      })}
    </div>
  )
}

function Badge({ state }) {
  return <span className={`tm__badge tm__badge--${state.toLowerCase()}`}>{state}</span>
}

function TimelineRow({ values, playIndex, height = 18 }) {
  const n = values.length
  const max = Math.max(...values, 0.000001)
  let d = ''
  for (let i = 0; i < n; i += 1) {
    const x = ((i + 0.5) / n) * 1000
    const h = (values[i] / max) * height
    if (h > 0) d += `M${x.toFixed(1)} ${height}V${(height - h).toFixed(2)}`
  }
  return (
    <svg className="tm__tl-svg" viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y={height * 0.35} width="1000" height={height * 0.65} className="tm__tl-band" />
      <path d={d} className="tm__tl-spikes" vectorEffect="non-scaling-stroke" />
      {playIndex !== null && playIndex !== undefined && <rect x={(playIndex / n) * 1000} y="0" width={Math.max(2, 1000 / n)} height={height} className="tm__tl-cursor" />}
    </svg>
  )
}

export default function ThreatMap() {
  useMeta({
    title: 'Live Cyber Threat Map',
    description:
      'A map of attack activity between countries from Cloudflare Radar, plus scanning sources, ports and exploited vulnerabilities, refreshed every 30 minutes.',
    image: THREAT_MAP_SOCIAL.path,
    imageAlt: THREAT_MAP_SOCIAL.alt,
    imageWidth: THREAT_MAP_SOCIAL.width,
    imageHeight: THREAT_MAP_SOCIAL.height,
    imageType: THREAT_MAP_SOCIAL.type,
  })

  const isMobile = useIsMobile()
  const world = useWorld()
  const [map, setMap] = useState(null)
  const [timeline, setTimeline] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const [intervalKey, setIntervalKey] = useState('1h')
  const [active, setActive] = useState({ web: true, ddos: true, bots: true, blocked: true, api: true, scanners: true })
  const [railOpen, setRailOpen] = useState(true)
  const [timelineOpen, setTimelineOpen] = useState(true)
  const [sheet, setSheet] = useState(null)
  const [playIndex, setPlayIndex] = useState(null)
  const [timelinePaused, setTimelinePaused] = useState(false)
  const timelineStarted = useRef(false)
  const [hover, setHover] = useState(null)
  const [showAbout, setShowAbout] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  const stageRef = useRef(null)
  const gridRef = useRef(null)
  const canvasRef = useRef(null)
  const gRef = useRef(null)
  const countryEls = useRef(new Map())
  const cam = useRef(null)
  const engine = useRef({ arcs: [], rings: [], heat: new Map(), last: 0, lastScan: 0, lastHeat: 0 })
  const samples = useRef(new Map())
  const live = useRef({ routes: [], active: {}, scanners: [], isMobile: false, shares: {}, volume: 1, typeWeights: null, world: null })

  const load = useCallback(async () => {
    try {
      const [m, t] = await Promise.all([getJson(MAP_URL), getJson(TIMELINE_URL).catch(() => null)])
      setMap(m)
      if (t) setTimeline(t)
      setLoadError(null)
    } catch (error) {
      setLoadError(error.message)
    }
  }, [])

  useEffect(() => {
    load()
    const poll = setInterval(load, POLL_MS)
    const tick = setInterval(() => setNow(Date.now()), 30000)
    return () => { clearInterval(poll); clearInterval(tick) }
  }, [load])

  // Stage fills the window below the site header.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const setTop = () => el.style.setProperty('--tm-top', `${Math.max(0, el.getBoundingClientRect().top + window.scrollY)}px`)
    setTop()
    window.addEventListener('resize', setTop)
    return () => window.removeEventListener('resize', setTop)
  }, [])

  const types = useMemo(() => map?.types || [], [map])
  const intervals = map?.intervals || [{ key: '1h', label: '1 hour' }, { key: '24h', label: '24 hours' }, { key: '30d', label: '1 month' }]
  const cf = map?.cloudflare
  const iv = cf?.intervals?.[intervalKey] || null
  // Cloudflare's finest bucket is 15 minutes, so the 1-hour view has only 4.
  // When an interval has too few buckets, the timeline shows the 24-hour series.
  const ownSeries = timeline?.cloudflare?.[intervalKey] || null
  const denser = timeline?.cloudflare?.['24h'] || null
  const seriesFallback = (ownSeries?.timestamps?.length || 0) < 12 && denser?.timestamps?.length > (ownSeries?.timestamps?.length || 0)
  const series = seriesFallback ? denser : ownSeries

  const resolveCountry = useCallback((code, name) => {
    if (!world) return null
    const id = ISO_NUMERIC[code]
    const feat = id ? world.byId.get(id) : world.features.find((f) => (f.properties?.name || '').toLowerCase() === String(name || '').toLowerCase())
    if (feat) {
      const box = SAMPLE_BOX[code]
      const centroid = box ? [(box[0][0] + box[1][0]) / 2, (box[0][1] + box[1][1]) / 2] : geoCentroid(feat)
      const point = PROJECTION(centroid)
      if (point && point.every(Number.isFinite)) return { point, id: String(feat.id), code }
    }
    if (SMALL_PLACES[code]) {
      const point = PROJECTION(SMALL_PLACES[code])
      if (point && point.every(Number.isFinite)) return { point, id: null, code }
    }
    return null
  }, [world])

  const { routes } = useMemo(() => buildRoutes(iv, types, resolveCountry), [iv, types, resolveCountry])
  const scanners = useMemo(() => (map?.dshield?.sources || []).map((s) => ({ ...s, point: PROJECTION([s.lon, s.lat]) }))
    .filter((s) => s.point && s.point.every(Number.isFinite)), [map])

  const topAttackers = iv?.origins?.length ? iv.origins.slice(0, 5) : rankFromPairs(iv?.pairs, 'origin')
  const topAttacked = iv?.targets?.length ? iv.targets.slice(0, 5) : rankFromPairs(iv?.pairs, 'target')
  const typeRows = types.map((t) => ({ key: t.key, name: t.label, v: Number(iv?.typeShares?.[t.key]) || 0 }))
    .filter((r) => r.v > 0).sort((a, b) => b.v - a.v)
  const cfState = freshness(cf?.fetchedAt, now)
  const alerts = useMemo(() => articlesInSection('news').slice(0, 4), [])

  const playing = playIndex !== null && series?.timestamps?.length
  const liveVolume = playing ? (series.total?.[playIndex] ?? 1) : (series?.total?.length ? series.total[series.total.length - 1] : 1)
  const liveTypeWeights = playing ? Object.fromEntries(types.map((t) => [t.key, series.byType?.[t.key]?.[playIndex] ?? 0])) : null

  useEffect(() => {
    live.current = { routes, active, scanners, isMobile, shares: iv?.typeShares || {}, volume: liveVolume, typeWeights: liveTypeWeights, world }
  })

  // --- Camera: frame Europe/Atlantic like a live-attack wall map; wheel/drag to explore.
  const frame = useCallback(() => {
    const el = stageRef.current
    if (!el) return null
    const W = el.clientWidth
    const H = el.clientHeight
    const mobile = W <= 900
    const viewW = mobile ? W : W - RAIL_W
    const viewH = mobile ? H - 150 : H - TL_H
    const spanLon = mobile ? 70 : 150
    const center = mobile ? [14, 30] : [14, 40]
    const k = viewW / ((spanLon / 360) * WORLD_W)
    const c = PROJECTION(center)
    return { k, x: viewW / 2 - k * c[0], y: (mobile ? 70 : 0) + viewH / 2 - k * c[1], k0: k }
  }, [])

  const drawGrid = useCallback(() => {
    const canvas = gridRef.current
    const c = cam.current
    if (!canvas || !c) return
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    if (canvas.width !== Math.round(rect.width * dpr)) { canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr) }
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, rect.width, rect.height)
    const minor = 6 * c.k
    const step = minor < 7 ? minor * 5 : minor
    const startX = ((c.x % step) + step) % step
    const startY = ((c.y % step) + step) % step
    const majorEvery = step === minor ? 5 : 1
    const ix0 = Math.round((startX - c.x) / step)
    const iy0 = Math.round((startY - c.y) / step)
    for (let i = 0, x = startX; x <= rect.width; i += 1, x += step) {
      const major = ((ix0 + i) % majorEvery + majorEvery) % majorEvery === 0
      ctx.strokeStyle = major ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.055)'
      ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, rect.height); ctx.stroke()
    }
    for (let i = 0, y = startY; y <= rect.height; i += 1, y += step) {
      const major = ((iy0 + i) % majorEvery + majorEvery) % majorEvery === 0
      ctx.strokeStyle = major ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.055)'
      ctx.beginPath(); ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(rect.width, Math.round(y) + 0.5); ctx.stroke()
    }
  }, [])

  const applyCamera = useCallback(() => {
    const c = cam.current
    if (!c) return
    if (gRef.current) gRef.current.setAttribute('transform', `translate(${c.x.toFixed(2)} ${c.y.toFixed(2)}) scale(${c.k.toFixed(4)})`)
    drawGrid()
  }, [drawGrid])

  // Initial framing with a short zoom-in, and reframing on resize.
  useEffect(() => {
    if (!world) return undefined
    const target = frame()
    if (!target) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    if (reduce) {
      cam.current = target
      applyCamera()
    } else {
      const start = performance.now()
      const from = { ...target, k: target.k * 0.62 }
      const el = stageRef.current
      const cx = el.clientWidth / 2
      const cy = el.clientHeight / 2
      const step = (t) => {
        const p = Math.min(1, (t - start) / 2200)
        const e = 1 - (1 - p) ** 3
        const k = from.k + (target.k - from.k) * e
        // zoom about the framed centre
        const mx = (cx - target.x) / target.k
        const my = (cy - target.y) / target.k
        cam.current = { ...target, k, x: cx - mx * k, y: cy - my * k }
        applyCamera()
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const onResize = () => { cam.current = frame(); applyCamera() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [world, frame, applyCamera])

  // Wheel zoom (desktop) and drag pan (all).
  const drag = useRef(null)
  useEffect(() => {
    const el = stageRef.current?.querySelector('.tm__map')
    if (!el) return undefined
    const onWheel = (ev) => {
      const c = cam.current
      if (!c) return
      ev.preventDefault()
      const rect = el.getBoundingClientRect()
      const px = ev.clientX - rect.left
      const py = ev.clientY - rect.top
      const factor = ev.deltaY < 0 ? 1.18 : 1 / 1.18
      const k = Math.max(c.k0 * 0.55, Math.min(c.k0 * 10, c.k * factor))
      const mx = (px - c.x) / c.k
      const my = (py - c.y) / c.k
      cam.current = { ...c, k, x: px - mx * k, y: py - my * k }
      setHover(null)
      applyCamera()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [applyCamera, world])

  const onPointerDown = (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return
    drag.current = { x: ev.clientX, y: ev.clientY, cam: cam.current, moved: false }
  }
  const onPointerMove = (ev) => {
    const d = drag.current
    if (!d || !d.cam) return
    const dx = ev.clientX - d.x
    const dy = ev.clientY - d.y
    if (!d.moved && Math.hypot(dx, dy) < 4) return
    d.moved = true
    setHover(null)
    cam.current = { ...d.cam, x: d.cam.x + dx, y: d.cam.y + dy }
    applyCamera()
  }
  const onPointerUp = () => { drag.current = null }

  // Random point inside a country (for spreading line ends like city-level feeds).
  const samplePoint = (id, code, fallback) => {
    const w = live.current.world
    if (!w || !id) return fallback
    let list = samples.current.get(id)
    if (!list) {
      list = []
      const f = w.byId.get(id)
      if (f) {
        const b = SAMPLE_BOX[code] || geoBounds(f)
        for (let tries = 0; tries < 160 && list.length < 18; tries += 1) {
          const lon = b[0][0] + Math.random() * (b[1][0] - b[0][0])
          const lat = b[0][1] + Math.random() * (b[1][1] - b[0][1])
          if (geoContains(f, [lon, lat])) list.push(PROJECTION([lon, lat]))
        }
      }
      if (!list.length) list.push(fallback)
      samples.current.set(id, list)
    }
    return list[Math.floor(Math.random() * list.length)]
  }

  // Animation loop.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let geom = { dpr: 1, w: 0, h: 0 }
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      geom = { dpr, w: rect.width, h: rect.height }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const loop = (t) => {
      const st = live.current
      const e = engine.current
      const c = cam.current
      if (!c) { raf = requestAnimationFrame(loop); return }

      // Spawn new lines from weighted routes.
      const baseRate = st.isMobile ? 22 : 26
      const rate = reduce ? 1 : baseRate * (0.4 + 0.6 * Math.max(0, Math.min(1, st.volume)))
      if (!e.last) e.last = t
      const elapsed = Math.min(300, t - e.last)
      e.last = t
      let expected = (rate * elapsed) / 1000
      while (expected > 0 && st.routes.length) {
        if (expected < 1 && Math.random() > expected) break
        expected -= 1
        const route = pickRoute(st.routes, st.active, Math.random, st.typeWeights, st.shares)
        if (!route) break
        const from = samplePoint(route.originId, route.o, route.from)
        let to = samplePoint(route.targetId, route.t, route.to)
        if (route.o === route.t && from === to) to = [to[0] + 2, to[1] + 1]
        const dist = Math.hypot(to[0] - from[0], to[1] - from[1])
        e.arcs.push({ route, from, to, c: arcControl(from, to, 0.14), start: t, grow: 700 + Math.min(1400, dist * 2.2) + Math.random() * 300, hold: 250, fade: 1500 })
        if (e.arcs.length > 320) e.arcs.shift()
      }
      if (st.active.scanners && st.scanners.length && t - e.lastScan > (st.isMobile ? 900 : 600)) {
        e.lastScan = t
        const total = st.scanners.reduce((s, x) => s + Math.sqrt(x.reports || 1), 0)
        let r = Math.random() * total
        const pick = st.scanners.find((x) => (r -= Math.sqrt(x.reports || 1)) <= 0) || st.scanners[0]
        e.rings.push({ at: pick.point, start: t, dur: 1800, scanner: true })
      }

      // Draw in screen space (crisp 1px lines at any zoom).
      ctx.setTransform(geom.dpr, 0, 0, geom.dpr, 0, 0)
      ctx.clearRect(0, 0, geom.w, geom.h)
      ctx.lineCap = 'round'
      const S = (p) => [p[0] * c.k + c.x, p[1] * c.k + c.y]
      const next = []
      for (const a of e.arcs) {
        const style = TYPE_STYLE[a.route.type] || TYPE_STYLE.web
        const age = t - a.start
        const life = a.grow + a.hold + a.fade
        if (age >= life) continue
        next.push(a)
        const g = Math.min(1, age / a.grow)
        const eased = 1 - (1 - g) ** 2
        const alpha = age < a.grow + a.hold ? 0.62 : 0.62 * (1 - (age - a.grow - a.hold) / a.fade)
        ctx.strokeStyle = `rgba(${style.stroke},${alpha.toFixed(3)})`
        ctx.lineWidth = style.width
        ctx.setLineDash(style.dash)
        ctx.beginPath()
        const steps = 28
        let head = S(a.from)
        ctx.moveTo(head[0], head[1])
        for (let i = 1; i <= steps; i += 1) {
          head = S(bezier(a.from, a.c, a.to, (eased * i) / steps))
          ctx.lineTo(head[0], head[1])
        }
        ctx.stroke()
        if (g < 1) {
          ctx.setLineDash([])
          ctx.fillStyle = `rgba(255,255,255,${Math.min(1, alpha + 0.3).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(head[0], head[1], 1.7, 0, Math.PI * 2)
          ctx.fill()
        } else if (!a.landed) {
          a.landed = true
          e.rings.push({ at: a.to, start: t, dur: 900 })
          bumpHeat(e, a.route.targetId, a.route.type)
        }
      }
      e.arcs = next
      ctx.setLineDash([])
      const ringsNext = []
      for (const r of e.rings) {
        const p = (t - r.start) / r.dur
        if (p >= 1) continue
        ringsNext.push(r)
        const at = S(r.at)
        ctx.strokeStyle = `rgba(255,255,255,${((1 - p) * (r.scanner ? 0.75 : 0.55)).toFixed(3)})`
        ctx.lineWidth = 1
        if (r.scanner) ctx.setLineDash([2, 2])
        ctx.beginPath()
        ctx.arc(at[0], at[1], r.scanner ? 2.5 + p * 11 : 1.5 + p * 7, 0, Math.PI * 2)
        ctx.stroke()
        ctx.setLineDash([])
        if (r.scanner) {
          ctx.fillStyle = `rgba(255,255,255,${(1 - p * 0.6).toFixed(3)})`
          ctx.beginPath(); ctx.arc(at[0], at[1], 1.8, 0, Math.PI * 2); ctx.fill()
        }
      }
      e.rings = ringsNext.slice(-200)

      // Attacked countries fill with the attack type's gray, then fade.
      if (t - e.lastHeat > 100) {
        const decay = Math.pow(0.93, (t - e.lastHeat) / 100)
        e.lastHeat = t
        for (const [id, h] of e.heat) {
          const el = countryEls.current.get(id)
          const v = h.v * decay
          if (el) {
            if (v > 0.04) {
              el.style.fill = h.fill
              el.style.fillOpacity = String(Math.min(0.92, 0.25 + v * 0.3))
            } else {
              el.style.fill = ''
              el.style.fillOpacity = ''
            }
          }
          if (v <= 0.04) e.heat.delete(id)
          else e.heat.set(id, { ...h, v })
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  // Timeline: once the series is loaded, start the cursor at the first bucket.
  useEffect(() => {
    if (timelineStarted.current || !series?.timestamps?.length) return
    timelineStarted.current = true
    setPlayIndex(0)
  }, [series])

  // Timeline: step through the interval's buckets in ~20 seconds and loop
  // continuously back to the first bucket. Pause holds the cursor in place.
  useEffect(() => {
    if (timelinePaused || playIndex === null || !series?.timestamps?.length) return undefined
    const n = series.timestamps.length
    const step = Math.max(28, Math.min(2500, 20000 / n))
    const id = setTimeout(() => setPlayIndex((i) => (i === null ? 0 : (i + 1) % n)), step)
    return () => clearTimeout(id)
  }, [playIndex, series, timelinePaused])

  const toggle = (key) => setActive((cur) => ({ ...cur, [key]: !cur[key] }))
  const setInterval_ = (key) => { setIntervalKey(key); if (timelineStarted.current) setPlayIndex(0) }
  const subscribe = () => document.querySelector('.tm__site-footer .newsletter, .tm__site-footer')?.scrollIntoView({ behavior: 'smooth' })

  const hoverInfo = hover && {
    ...hover,
    origin: iv?.origins?.find((o) => ISO_NUMERIC[o.code] === hover.id),
    target: iv?.targets?.find((o) => ISO_NUMERIC[o.code] === hover.id),
  }
  const onCountryEnter = (c) => {
    if (drag.current?.moved) return
    const cm = cam.current
    const f = world?.byId.get(c.id)
    const p = f && cm ? PROJECTION(geoCentroid(f)) : null
    setHover({ id: c.id, name: c.name, x: p ? p[0] * cm.k + cm.x : 0, y: p ? p[1] * cm.k + cm.y : 0 })
  }

  const intervalSelect = (
    <label className="tm__interval">
      <span className="tm__label">Statistics interval</span>
      <select className="tm__select" value={intervalKey} onChange={(e) => setInterval_(e.target.value)}>
        {intervals.map((i) => <option key={i.key} value={i.key}>{i.label}</option>)}
      </select>
    </label>
  )

  const shareLinks = (
    <div className="tm__share" aria-label="Share this map">
      <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(PAGE_URL)}&text=${encodeURIComponent('Live Cyber Threat Map — Offline Theory')}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">X</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">in</a>
    </div>
  )

  const typesPanel = (
    <div className={`tm__types${sheet === 'filter' ? ' is-open' : ''}`}>
      <h2 className="tm__overlay-title" id="tm-types-h">Attack types</h2>
      <section className="tm__box" aria-labelledby="tm-types-h">
        <ul className="tm__checks">
          {[...types, SCANNERS].map((t) => (
            <li key={t.key}>
              <button type="button" className={`tm__check${active[t.key] ? ' is-on' : ''}`} onClick={() => toggle(t.key)} aria-pressed={active[t.key]} title={t.note}>
                <span className="tm__tick" aria-hidden="true" style={{ '--tm-type': t.key === 'scanners' ? '#CFCFCF' : TYPE_STYLE[t.key]?.fill }}>{active[t.key] ? '✓' : ''}</span>
                <span className="tm__check-label">{t.label}</span>
                <svg className="tm__swatch" viewBox="0 0 30 8" aria-hidden="true">
                  {t.key === 'scanners'
                    ? <circle cx="15" cy="4" r="3" fill="none" stroke="#CFCFCF" strokeDasharray="1.5 1.5" />
                    : <line x1="1" y1="4" x2="29" y2="4" stroke={`rgb(${TYPE_STYLE[t.key]?.stroke})`} strokeWidth={TYPE_STYLE[t.key]?.width + 0.4} strokeDasharray={TYPE_STYLE[t.key]?.dash.join(' ')} strokeLinecap="round" />}
                </svg>
              </button>
            </li>
          ))}
        </ul>
        {isMobile && intervalSelect}
      </section>
      {!isMobile && shareLinks}
    </div>
  )

  const timelinePanel = (
    <section className={`tm__timeline${timelineOpen ? '' : ' is-collapsed'}${sheet === 'timeline' ? ' is-open' : ''}`} aria-label="Attack activity timeline">
      <div className="tm__tl-controls">
        <button type="button" className="tm__btn tm__btn--small tm__btn--ghost" onClick={() => setTimelinePaused((p) => !p)} disabled={!series?.timestamps?.length} aria-pressed={timelinePaused} aria-label={timelinePaused ? 'Play timeline' : 'Pause timeline'}>
          {timelinePaused ? '▶ Play' : '❚❚ Pause'}
        </button>
        {!isMobile && <button type="button" className="tm__btn tm__btn--small tm__btn--ghost" onClick={() => setTimelineOpen(false)}>✕ Collapse</button>}
      </div>
      {series?.timestamps?.length ? (
        <div className="tm__tl-chart">
          <div className="tm__tl-axis" aria-hidden="true">
            {series.timestamps.map((ts, i) => {
              const n = series.timestamps.length
              const every = Math.max(1, Math.ceil(n / (isMobile ? 2 : 3)))
              return (i % every === Math.floor(every / 2) && i / n < 0.86)
                ? <span key={ts} className="tm__tl-tick" style={{ left: `${((i + 0.5) / n) * 100}%` }}>{fmtTick(ts, series.agg)}</span>
                : null
            })}
            {seriesFallback && <span className="tm__tl-note">Showing 24 h · {series.agg === '15m' ? '15-min' : series.agg} buckets</span>}
            <span className="tm__tl-now">{playIndex === null ? 'Now' : fmtTick(series.timestamps[playIndex], series.agg === '15m' ? '15m' : '15m')}</span>
          </div>
          <div className="tm__tl-grid">
            <div className="tm__tl-rows">
              {types.map((t) => (
                <div key={t.key} className={`tm__tl-row${active[t.key] ? '' : ' is-off'}`} style={{ '--tm-type': TYPE_STYLE[t.key]?.fill }}>
                  <TimelineRow values={series.byType?.[t.key] || []} playIndex={playIndex} />
                </div>
              ))}
            </div>
            <ul className="tm__tl-labels">
              {types.map((t) => <li key={t.key} className={active[t.key] ? '' : 'is-off'} style={{ color: TYPE_STYLE[t.key]?.fill }}>{t.label}</li>)}
            </ul>
          </div>
        </div>
      ) : <p className="tm__empty">Timeline data is not available yet for this interval.</p>}
    </section>
  )

  const railPanel = (
    <aside className={`tm__rail${railOpen ? '' : ' is-collapsed'}${sheet === 'data' ? ' is-open' : ''}`} aria-label="Threat statistics">
      <div className="tm__rail-head">
        <h2 className="tm__rail-title">Live Cyber Threat Map</h2>
        {!isMobile && intervalSelect}
      </div>
      <section className="tm__section">
        <h3 className="tm__section-title">Top attackers</h3>
        <RankList rows={topAttackers} empty="No Cloudflare data for this interval yet." />
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Top attacked</h3>
        <RankList rows={topAttacked} empty="No Cloudflare data for this interval yet." />
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Top attack vectors</h3>
        <RankList rows={typeRows} empty="No attack-type mix for this interval yet." />
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Top application weaknesses</h3>
        <RankList rows={(map?.nvd?.cwe48h || []).map((c) => ({ key: c.id, name: c.name, v: c.count }))} unit="count" empty="No NVD data." />
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Top scanned ports</h3>
        <PortMosaic ports={map?.dshield?.ports} />
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Confirmed exploited</h3>
        <div className="tm__stats">
          <div><span className="tm__stat">{map?.kev?.total?.toLocaleString('en-US') ?? '—'}</span><span className="tm__stat-label">in CISA&rsquo;s catalog</span></div>
          <div><span className="tm__stat">{map?.kev?.added7d ?? '—'}</span><span className="tm__stat-label">added in 7 days</span></div>
          <div><span className="tm__stat">{map?.kev?.added30d ?? '—'}</span><span className="tm__stat-label">added in 30 days</span></div>
        </div>
      </section>
      <section className="tm__section">
        <h3 className="tm__section-title">Data freshness</h3>
        <ul className="tm__fresh">
          <li><span>Cloudflare Radar</span><Badge state={cfState} /><small>Fetched {fmtLocal(cf?.fetchedAt)} · data through {fmtLocal(iv?.lastUpdated)}</small></li>
          <li><span>SANS DShield</span><Badge state={freshness(map?.providers?.dshield?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.dshield?.fetchedAt)}</small></li>
          <li><span>NIST NVD</span><Badge state={freshness(map?.providers?.nvd?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.nvd?.fetchedAt)}</small></li>
          <li><span>CISA KEV</span><Badge state={freshness(map?.providers?.cisa_kev?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.cisa_kev?.fetchedAt)}</small></li>
        </ul>
        <p className="tm__fine">Rebuilt with fresh data about every 30 minutes; Cloudflare&rsquo;s aggregates run an hour or two behind real time. Ports: SANS DShield{map?.dshield?.portsDate ? `, ${map.dshield.portsDate}` : ''}. Weaknesses: CVEs NIST published in the last 48 hours. ThreatFox and Recent Breaches stay off pending licensing.</p>
      </section>
    </aside>
  )

  const linkRow = (
    <div className="tm__links">
      <span>&copy; 2026 Offline Theory</span>
      <button type="button" className="tm__linkish" onClick={() => setShowAbout(true)}>ⓘ How this map works</button>
      <Link to="/about">About</Link>
      <Link to="/privacy">Privacy</Link>
      <span className="tm__links-note">Lines visualize Cloudflare Radar&rsquo;s aggregated attack shares, not individual attacks.</span>
    </div>
  )

  return (
    <div className={`tm${railOpen ? '' : ' tm--rail-collapsed'}${timelineOpen ? '' : ' tm--tl-collapsed'}`}>
      <div className="tm__stage" ref={stageRef}>
        <div className="tm__map" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onPointerLeave={onPointerUp}>
          <canvas className="tm__grid" ref={gridRef} aria-hidden="true" />
          <svg className="tm__svg" role="img" aria-label="World map of attack activity">
            <g ref={gRef}>
              {world?.paths.map((c) => (
                <path
                  key={c.id + c.name}
                  ref={(el) => { if (el && c.id !== 'undefined') countryEls.current.set(c.id, el) }}
                  className="tm__country"
                  d={c.d}
                  vectorEffect="non-scaling-stroke"
                  onMouseEnter={() => onCountryEnter(c)}
                  onMouseLeave={() => setHover(null)}
                />
              ))}
            </g>
          </svg>
          <canvas className="tm__canvas" ref={canvasRef} aria-hidden="true" />
          {hoverInfo && !isMobile && (
            <div className="tm__chip" role="status" style={{ left: hoverInfo.x, top: hoverInfo.y }}>
              <strong>{hoverInfo.name}</strong>
              {(hoverInfo.origin || hoverInfo.target) && (
                <span>
                  {hoverInfo.origin && `Origin ${hoverInfo.origin.v.toFixed(1)} %`}
                  {hoverInfo.origin && hoverInfo.target && ' · '}
                  {hoverInfo.target && `Target ${hoverInfo.target.v.toFixed(1)} %`}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="tm__brand">
          <span className="tm__brand-name">Offline Theory</span>
          <span className="tm__brand-sub">Live Cyber Threat Map</span>
          <span className="tm__brand-note">Powered by public threat data</span>
          <span className="tm__brand-status">
            <span className={`tm__dot tm__dot--${cfState.toLowerCase()}`} aria-hidden="true" />
            {cfState === 'LIVE' ? 'Live' : cfState === 'RECENT' ? 'Recent' : cfState === 'STALE' ? 'Delayed' : 'Offline'} · data through {fmtLocal(iv?.lastUpdated, { month: undefined, day: undefined })}
          </span>
        </div>

        {!isMobile && <Link className="tm__btn tm__btn--solid tm__cta-news" to="/news">Latest breach news</Link>}
        {!isMobile && (
          <div className="tm__cta-right">
            <button type="button" className="tm__btn" onClick={() => setShowAbout(true)}>How this map works</button>
            <button type="button" className="tm__btn tm__btn--solid" onClick={subscribe}>Subscribe</button>
          </div>
        )}

        {isMobile && (
          <div className="tm__mobile-top">
            <Link className="tm__btn tm__btn--solid" to="/news">Latest breach news</Link>
            <button type="button" className={`tm__btn tm__btn--ghost${sheet === 'filter' ? ' is-active' : ''}`} onClick={() => setSheet(sheet === 'filter' ? null : 'filter')} aria-expanded={sheet === 'filter'}>
              <svg className="tm__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2v12M8 2v12M13 2v12" /><path d="M1.5 10h3M6.5 5h3M11.5 9h3" strokeWidth="2.2" /></svg> Filter attacks
            </button>
            {shareLinks}
          </div>
        )}

        {typesPanel}

        <div className={`tm__alerts${sheet === 'alerts' ? ' is-open' : ''}`}>
          <h2 className="tm__overlay-title" id="tm-alerts-h">Threat alerts</h2>
          <section className="tm__box" aria-labelledby="tm-alerts-h">
            <ul>
              {alerts.map((a) => (
                <li key={a.slug}><Link to={`/article/${a.slug}`}><span className="tm__ext" aria-hidden="true">↗</span>{a.title}</Link></li>
              ))}
            </ul>
          </section>
        </div>

        {!isMobile && !timelineOpen && (
          <button type="button" className="tm__btn tm__btn--small tm__btn--ghost tm__tl-show" onClick={() => setTimelineOpen(true)}>Show timeline</button>
        )}
        {timelinePanel}

        {!isMobile && (
          <button type="button" className="tm__rail-toggle" onClick={() => setRailOpen((v) => !v)} aria-expanded={railOpen}>
            {railOpen ? '✕ Collapse' : 'Statistics'}
          </button>
        )}
        {railPanel}

        {isMobile && (
          <div className="tm__mobile-bottom">
            <div className="tm__mobile-row">
              <button type="button" className={`tm__btn tm__btn--ghost${sheet === 'alerts' ? ' is-active' : ''}`} onClick={() => setSheet(sheet === 'alerts' ? null : 'alerts')}>Threat alerts</button>
              <button type="button" className="tm__btn tm__btn--solid" onClick={subscribe}>Subscribe</button>
            </div>
            <div className="tm__mobile-row">
              <button type="button" className={`tm__btn tm__btn--ghost${sheet === 'timeline' ? ' is-active' : ''}`} onClick={() => setSheet(sheet === 'timeline' ? null : 'timeline')}><svg className="tm__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 14h14M2 12l4-5 3 3 5-7" /></svg> Timeline</button>
              <button type="button" className={`tm__btn tm__btn--ghost${sheet === 'data' ? ' is-active' : ''}`} onClick={() => setSheet(sheet === 'data' ? null : 'data')}><svg className="tm__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14V9M5 14V5M8 14V2M11 14V7M14 14V10" strokeWidth="1.8" /></svg> Data</button>
            </div>
            {linkRow}
          </div>
        )}
        {!isMobile && linkRow}

        {loadError && <p className="tm__error">Threat data could not be loaded ({loadError}). Retrying every 5 minutes.</p>}

        {showAbout && (
          <div className="tm__modal" role="dialog" aria-modal="true" aria-labelledby="tm-about-h" onClick={() => setShowAbout(false)}>
            <div className="tm__modal-card" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="tm__modal-close" onClick={() => setShowAbout(false)} aria-label="Close">✕</button>
              <h2 id="tm-about-h" className="tm__section-title">How this map works</h2>
              <p>Each line is drawn from <a href="https://radar.cloudflare.com/security/application-layer" target="_blank" rel="noopener noreferrer">Cloudflare Radar</a>&rsquo;s published Layer 7 attack data: which countries attacks come from and go to, as shares of all mitigated attack traffic, and how the mix of attack types and overall volume change over time. Busier country pairs and types fire more often; line ends are spread across each country. Countries fill in when a line lands.</p>
              <p>The lines are a visualization of those aggregated shares, not a feed of individual attacks. Cloudflare publishes country pairs per type only for DDoS, so web, bot, blocked-source and API lines use the all-attack country pairs split by each type&rsquo;s share.</p>
              <p>Line styles: web attacks solid white, DDoS heavier light gray, bots dashed, blocked sources dotted, API abuse dash-dot. Scanner rings are top scanning sources reported by <a href="https://isc.sans.edu/" target="_blank" rel="noopener noreferrer">SANS DShield</a> sensors; DShield publishes no targets, so they have no lines.</p>
              <p>Scroll to zoom and drag to move the map. The timeline shows relative volume per type (each row on its own scale); Replay steps through it and paces the lines to each period. The site rebuilds with fresh data about every 30 minutes. Cloudflare&rsquo;s aggregates run an hour or two behind real time; LIVE means fetched in the last 45 minutes, RECENT within 3 hours, STALE beyond that.</p>
            </div>
          </div>
        )}
      </div>

      <div className="tm__site-footer">
        <InfoBar />
        <Newsletter />
        <p className="tm__site-footer-credit">
          Data: <a href="https://radar.cloudflare.com/" target="_blank" rel="noopener noreferrer">Cloudflare Radar</a> (aggregated Layer 7 attack data)
          {' · '}<a href="https://isc.sans.edu/api/" target="_blank" rel="noopener noreferrer">SANS Technology Institute / Internet Storm Center (DShield)</a>
          {' · '}<a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer">CISA KEV</a>
          {' · '}<a href="https://nvd.nist.gov/" target="_blank" rel="noopener noreferrer">NIST NVD</a>
          {' · '}<a href="https://ipwho.is/" target="_blank" rel="noopener noreferrer">ipwho.is</a>
          {' · '}DShield data: commercial use with attribution; not for resale. Lines visualize aggregated shares, not individual attacks. ThreatFox and Recent Breaches are disabled pending licensing.
        </p>
      </div>
    </div>
  )
}

function bumpHeat(e, id, type) {
  if (!id) return
  const cur = e.heat.get(id)
  e.heat.set(id, { v: Math.min(2.2, (cur?.v || 0) + 0.7), fill: (TYPE_STYLE[type] || TYPE_STYLE.web).fill })
}
