import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { geoCentroid, geoGraticule, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import worldTopo from 'world-atlas/countries-110m.json'
import { useMeta } from '../hooks/useMeta.js'
import InfoBar from '../components/InfoBar.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { articlesInSection } from '../data/articles.js'
import { ISO_NUMERIC, SMALL_PLACES } from './threatMapCountries.js'
import { arcControl, bezier, buildRoutes, freshness, pickRoute, rankFromPairs } from './threatMapStream.js'
import './ThreatMap.css'

/**
 * LIVE CYBER THREAT MAP — a full-screen live attack map in the site's
 * black-and-white theme: a continuous stream of attack arcs (one line
 * style per attack type), target countries lighting up on impact, attack
 * type checkboxes, a statistics interval menu, top attackers / attacked
 * and other rankings in a right rail, and a live timeline along the bottom.
 * On phones the panels fold into Filter Attacks / Timeline / Data sheets.
 *
 * Data honesty: every number comes from published aggregates —
 * Cloudflare Radar Layer 7 attack shares (country pairs, top locations,
 * attack-type mix, relative volume over time), SANS DShield, CISA KEV and
 * NIST NVD — fetched at build time and refreshed every 30 minutes. The
 * arcs are a visualization paced by those shares; they are not individual
 * attacks, and the page says so.
 */

const BASE = import.meta.env.BASE_URL
const MAP_URL = `${BASE}data/threat-map.json`
const TIMELINE_URL = `${BASE}data/threat-timeline.json`
const POLL_MS = 5 * 60 * 1000
const MAP_W = 1200
const MAP_H = 620
const RAIL_W = 300

const TYPE_STYLE = {
  web: { stroke: '#FFFFFF', width: 1.4, dash: [], label: 'solid white' },
  ddos: { stroke: '#FFFFFF', width: 2.6, dash: [], glow: true, label: 'heavy white' },
  bots: { stroke: '#BDBDBD', width: 1.3, dash: [6, 4], label: 'dashed gray' },
  blocked: { stroke: '#8E8E8E', width: 1.5, dash: [1.2, 3.4], label: 'dotted gray' },
  api: { stroke: '#D6D6D6', width: 1.3, dash: [9, 3, 2, 3], label: 'dash-dot' },
}
const SCANNERS = { key: 'scanners', label: 'Scanners', note: 'Top reported scanning sources from SANS DShield sensors. Sources only — DShield does not publish targets.' }

const LAND = feature(worldTopo, worldTopo.objects.land)
const COUNTRIES = feature(worldTopo, worldTopo.objects.countries).features
const PROJECTION = geoNaturalEarth1().fitExtent([[0, 8], [MAP_W, MAP_H - 8]], LAND)
const PATH = geoPath(PROJECTION)
const GRATICULE = PATH(geoGraticule().step([20, 20])())
const FEATURE_BY_ID = new Map(COUNTRIES.map((c) => [String(c.id), c]))
const COUNTRY_PATHS = COUNTRIES.map((c) => ({ id: String(c.id), name: c.properties?.name || '', d: PATH(c) || '' }))
const pointCache = new Map()

function resolveCountry(code, name) {
  const key = code || name
  if (pointCache.has(key)) return pointCache.get(key)
  let out = null
  const id = ISO_NUMERIC[code]
  const feat = id ? FEATURE_BY_ID.get(id) : null
  if (feat) {
    const centroid = code === 'US' ? [-98.5, 39.5] : code === 'FR' ? [2.4, 46.6] : code === 'NO' ? [9, 61] : geoCentroid(feat)
    const point = PROJECTION(centroid)
    if (point && point.every(Number.isFinite)) out = { point, id: String(feat.id) }
  } else if (SMALL_PLACES[code]) {
    const point = PROJECTION(SMALL_PLACES[code])
    if (point && point.every(Number.isFinite)) out = { point, id: null }
  }
  if (!out && name) {
    const lower = name.toLowerCase()
    const match = COUNTRIES.find((c) => (c.properties?.name || '').toLowerCase() === lower)
    if (match) {
      const point = PROJECTION(geoCentroid(match))
      if (point && point.every(Number.isFinite)) out = { point, id: String(match.id) }
    }
  }
  pointCache.set(key, out)
  return out
}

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
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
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

function RankList({ rows, unit = '%', empty }) {
  if (!rows || rows.length === 0) return <p className="tm__empty">{empty}</p>
  const max = Math.max(...rows.map((r) => r.v), 0.0001)
  return (
    <ol className="tm__rank">
      {rows.map((r) => (
        <li key={r.key || r.code || r.name} className="tm__rank-row">
          <span className="tm__rank-bar" style={{ width: `${Math.max(2, (r.v / max) * 100)}%` }} aria-hidden="true" />
          <span className="tm__rank-name">
            {r.code && <span className="tm__flag" aria-hidden="true">{flagEmoji(r.code)}</span>}
            {r.name}
          </span>
          <span className="tm__rank-val">{unit === '%' ? `${r.v >= 10 ? Math.round(r.v) : r.v.toFixed(1)} %` : r.v.toLocaleString('en-US')}</span>
        </li>
      ))}
    </ol>
  )
}

function Badge({ state }) {
  return <span className={`tm__badge tm__badge--${state.toLowerCase()}`}>{state}</span>
}

export default function ThreatMap() {
  useMeta({
    title: 'Live Cyber Threat Map',
    description:
      'Live Cyber Threat Map — attack activity between countries from Cloudflare Radar, plus scanning sources, scanned ports and exploited vulnerabilities, refreshed every 30 minutes.',
  })

  const isMobile = useIsMobile()
  const [map, setMap] = useState(null)
  const [timeline, setTimeline] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const [intervalKey, setIntervalKey] = useState('24h')
  const [active, setActive] = useState({ web: true, ddos: true, bots: true, blocked: true, api: true, scanners: true })
  const [railOpen, setRailOpen] = useState(true)
  const [timelineOpen, setTimelineOpen] = useState(true)
  const [sheet, setSheet] = useState(null)
  const [playIndex, setPlayIndex] = useState(null)
  const [hover, setHover] = useState(null)
  const [showAbout, setShowAbout] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const [panX, setPanX] = useState(0)

  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const countryEls = useRef(new Map())
  const engine = useRef({ arcs: [], rings: [], heat: new Map(), last: 0, lastScan: 0, lastHeat: 0 })
  const live = useRef({ routes: [], active: {}, scanners: [], isMobile: false, view: { x: 0, y: 0, w: MAP_W, h: MAP_H, fit: 'meet' }, shares: {}, volume: 1, typeWeights: null })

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
  const series = timeline?.cloudflare?.[intervalKey] || null
  const { routes, byMixTypes } = useMemo(() => buildRoutes(iv, types, resolveCountry), [iv, types])
  const scanners = useMemo(() => (map?.dshield?.sources || []).map((s) => ({
    ...s, point: PROJECTION([s.lon, s.lat]),
  })).filter((s) => s.point && s.point.every(Number.isFinite)), [map])

  const topAttackers = iv?.origins?.length ? iv.origins.slice(0, 5) : rankFromPairs(iv?.pairs, 'origin')
  const topAttacked = iv?.targets?.length ? iv.targets.slice(0, 5) : rankFromPairs(iv?.pairs, 'target')
  const typeRows = types.map((t) => ({ key: t.key, name: t.label, v: Number(iv?.typeShares?.[t.key]) || 0 }))
    .sort((a, b) => b.v - a.v)
  const cfState = freshness(cf?.fetchedAt, now)
  const intervalLabel = intervals.find((i) => i.key === intervalKey)?.label || ''
  const alerts = useMemo(() => articlesInSection('news').slice(0, 4), [])

  // Values the animation loop reads without re-subscribing.
  const playing = playIndex !== null && series?.timestamps?.length
  const liveVolume = playing ? (series.total?.[playIndex] ?? 1) : (series?.total?.length ? series.total[series.total.length - 1] : 1)
  const liveTypeWeights = playing ? Object.fromEntries(types.map((t) => [t.key, series.byType?.[t.key]?.[playIndex] ?? 0])) : null

  // View box: whole world on desktop (letterboxed), a pannable crop on phones.
  const view = isMobile
    ? { x: Math.max(0, Math.min(MAP_W - 520, 330 + panX)), y: 40, w: 520, h: 470, fit: 'slice' }
    : { x: 0, y: 0, w: MAP_W, h: MAP_H, fit: 'meet' }

  useEffect(() => {
    live.current = {
      routes, active, scanners, isMobile, view,
      shares: iv?.typeShares || {},
      volume: liveVolume,
      typeWeights: liveTypeWeights,
    }
  })

  // Animation loop: spawn arcs from weighted routes, draw, light up targets.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let geom = { scale: 1, ox: 0, oy: 0, dpr: 1, w: 0, h: 0 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      geom = { ...geom, dpr, w: rect.width, h: rect.height }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const frame = (t) => {
      const st = live.current
      const e = engine.current
      const v = st.view
      const fitScale = v.fit === 'slice' ? Math.max(geom.w / v.w, geom.h / v.h) : Math.min(geom.w / v.w, geom.h / v.h)
      const ox = (geom.w - v.w * fitScale) / 2 - v.x * fitScale
      const oy = (geom.h - v.h * fitScale) / 2 - v.y * fitScale
      geom.scale = fitScale

      // Spawn
      const baseRate = st.isMobile ? 4 : 7
      const rate = reduce ? 0.6 : baseRate * (0.3 + 0.7 * Math.max(0, Math.min(1, st.volume)))
      if (!e.last) e.last = t
      const elapsed = Math.min(400, t - e.last)
      e.last = t
      let expected = (rate * elapsed) / 1000
      while (expected > 0 && st.routes.length) {
        if (expected < 1 && Math.random() > expected) break
        expected -= 1
        const route = pickRoute(st.routes, st.active, Math.random, st.typeWeights, st.shares)
        if (!route) break
        const self = route.o === route.t
        const jitter = () => (Math.random() - 0.5) * 10
        const from = [route.from[0] + jitter(), route.from[1] + jitter()]
        const to = [route.to[0] + jitter() * 0.6, route.to[1] + jitter() * 0.6]
        e.arcs.push({ route, from, to, c: arcControl(from, to), start: t, dur: self ? 0 : 1500 + Math.random() * 1100, self })
        if (e.arcs.length > 160) e.arcs.shift()
      }
      if (st.active.scanners && st.scanners.length && t - e.lastScan > (st.isMobile ? 1600 : 1100)) {
        e.lastScan = t
        const total = st.scanners.reduce((s, x) => s + Math.sqrt(x.reports || 1), 0)
        let r = Math.random() * total
        const pick = st.scanners.find((x) => (r -= Math.sqrt(x.reports || 1)) <= 0) || st.scanners[0]
        e.rings.push({ at: pick.point, start: t, dur: 1600, scanner: true })
      }

      // Draw
      ctx.setTransform(geom.dpr, 0, 0, geom.dpr, 0, 0)
      ctx.clearRect(0, 0, geom.w, geom.h)
      ctx.setTransform(geom.dpr * fitScale, 0, 0, geom.dpr * fitScale, geom.dpr * ox, geom.dpr * oy)
      ctx.lineCap = 'round'
      const px = 1 / fitScale
      const next = []
      for (const a of e.arcs) {
        const style = TYPE_STYLE[a.route.type] || TYPE_STYLE.web
        if (a.self) {
          e.rings.push({ at: a.to, start: t, dur: 1300, style })
          bumpHeat(e, a.route.targetId)
          continue
        }
        const p = Math.min(1, (t - a.start) / a.dur)
        const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2
        const tail = Math.max(0, eased - 0.38)
        const steps = 18
        ctx.setLineDash(style.dash.map((d) => d * px))
        ctx.strokeStyle = style.stroke
        ctx.lineWidth = style.width * px
        ctx.shadowBlur = style.glow ? 8 : 0
        ctx.shadowColor = style.glow ? 'rgba(255,255,255,0.8)' : 'transparent'
        let prev = bezier(a.from, a.c, a.to, tail)
        for (let i = 1; i <= steps; i += 1) {
          const k = tail + ((eased - tail) * i) / steps
          const pt = bezier(a.from, a.c, a.to, k)
          ctx.globalAlpha = 0.08 + 0.85 * (i / steps)
          ctx.beginPath()
          ctx.moveTo(prev[0], prev[1])
          ctx.lineTo(pt[0], pt[1])
          ctx.stroke()
          prev = pt
        }
        ctx.setLineDash([])
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(prev[0], prev[1], (style.glow ? 2.6 : 1.9) * px, 0, Math.PI * 2)
        ctx.fill()
        if (p >= 1) {
          e.rings.push({ at: a.to, start: t, dur: 1100, style })
          bumpHeat(e, a.route.targetId)
        } else {
          next.push(a)
        }
      }
      e.arcs = next
      const ringsNext = []
      for (const r of e.rings) {
        const p = (t - r.start) / r.dur
        if (p >= 1) continue
        ringsNext.push(r)
        ctx.globalAlpha = (1 - p) * (r.scanner ? 0.8 : 0.95)
        ctx.strokeStyle = r.scanner ? '#CFCFCF' : '#FFFFFF'
        ctx.lineWidth = (r.scanner ? 1 : 1.4) * px
        ctx.setLineDash(r.scanner ? [2 * px, 2 * px] : [])
        ctx.beginPath()
        ctx.arc(r.at[0], r.at[1], (r.scanner ? 3 + p * 12 : 2 + p * 16) * px, 0, Math.PI * 2)
        ctx.stroke()
        if (r.scanner) {
          ctx.globalAlpha = 1 - p * 0.6
          ctx.fillStyle = '#FFFFFF'
          ctx.beginPath()
          ctx.arc(r.at[0], r.at[1], 1.8 * px, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.setLineDash([])
      ctx.globalAlpha = 1
      e.rings = ringsNext.slice(-120)

      // Target highlight: attacked countries light up and fade.
      if (t - e.lastHeat > 120) {
        const decay = Math.pow(0.9, (t - e.lastHeat) / 120)
        e.lastHeat = t
        for (const [id, value] of e.heat) {
          const el = countryEls.current.get(id)
          const nextValue = value * decay
          if (el) {
            const k = Math.min(1, nextValue / 3)
            const g = Math.round(26 + k * 150)
            el.style.fill = k > 0.02 ? `rgb(${g},${g},${g})` : ''
          }
          if (nextValue < 0.02) e.heat.delete(id)
          else e.heat.set(id, nextValue)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  // Replay: step through the interval's timeline buckets.
  useEffect(() => {
    if (playIndex === null || !series?.timestamps?.length) return undefined
    const n = series.timestamps.length
    const step = Math.max(350, Math.min(2500, 18000 / n))
    const id = setTimeout(() => setPlayIndex((i) => (i === null || i + 1 >= n ? null : i + 1)), step)
    return () => clearTimeout(id)
  }, [playIndex, series])


  const toggle = (key) => setActive((cur) => ({ ...cur, [key]: !cur[key] }))

  // Phone panning (drag the map sideways).
  const drag = useRef(null)
  const onPointerDown = (ev) => {
    if (!isMobile) return
    drag.current = { x: ev.clientX, pan: panX }
  }
  const onPointerMove = (ev) => {
    if (!drag.current) return
    const scale = stageRef.current ? stageRef.current.clientHeight / 470 : 1
    setPanX(drag.current.pan - (ev.clientX - drag.current.x) / scale)
  }
  const onPointerUp = () => { drag.current = null }

  const hoverInfo = hover && {
    name: hover.name,
    origin: iv?.origins?.find((o) => ISO_NUMERIC[o.code] === hover.id),
    target: iv?.targets?.find((o) => ISO_NUMERIC[o.code] === hover.id),
  }

  const typesPanel = (
    <section className={`tm__panel tm__types${sheet === 'filter' ? ' is-open' : ''}`} aria-labelledby="tm-types-h">
      <h2 id="tm-types-h" className="tm__panel-title">Attack types</h2>
      <ul className="tm__checks">
        {types.map((t) => (
          <li key={t.key}>
            <button type="button" className={`tm__check${active[t.key] ? ' is-on' : ''}`} onClick={() => toggle(t.key)} aria-pressed={active[t.key]} title={t.note}>
              <span className="tm__box" aria-hidden="true">{active[t.key] ? '✓' : ''}</span>
              <span className="tm__check-label">{t.label}</span>
              <svg className="tm__swatch" viewBox="0 0 34 8" aria-hidden="true">
                <line x1="1" y1="4" x2="33" y2="4" stroke={TYPE_STYLE[t.key]?.stroke} strokeWidth={TYPE_STYLE[t.key]?.width + 0.4} strokeDasharray={TYPE_STYLE[t.key]?.dash.join(' ')} strokeLinecap="round" />
              </svg>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className={`tm__check${active.scanners ? ' is-on' : ''}`} onClick={() => toggle('scanners')} aria-pressed={active.scanners} title={SCANNERS.note}>
            <span className="tm__box" aria-hidden="true">{active.scanners ? '✓' : ''}</span>
            <span className="tm__check-label">{SCANNERS.label}</span>
            <svg className="tm__swatch" viewBox="0 0 34 8" aria-hidden="true">
              <circle cx="17" cy="4" r="3" fill="none" stroke="#CFCFCF" strokeDasharray="1.5 1.5" />
            </svg>
          </button>
        </li>
      </ul>
      {isMobile && (
        <label className="tm__interval tm__interval--sheet">
          <span className="tm__label">Statistics interval</span>
          <select className="tm__select" value={intervalKey} onChange={(e) => { setIntervalKey(e.target.value); setPlayIndex(null) }}>
            {intervals.map((i) => <option key={i.key} value={i.key}>{i.label}</option>)}
          </select>
        </label>
      )}
      <p className="tm__fine">
        Arcs visualize Cloudflare Radar&rsquo;s aggregated attack shares, not individual attacks.{' '}
        <button type="button" className="tm__linkish" onClick={() => setShowAbout(true)}>How it works</button>
        {byMixTypes.length > 0 && <span className="tm__sr"> {byMixTypes.map((k) => types.find((t) => t.key === k)?.label).filter(Boolean).join(', ')} arcs use the all-attack country pairs split by type share.</span>}
      </p>
    </section>
  )

  const timelinePanel = (
    <section className={`tm__timeline${timelineOpen ? '' : ' is-collapsed'}${sheet === 'timeline' ? ' is-open' : ''}`} aria-labelledby="tm-tl-h">
      <div className="tm__tl-head">
        <h2 id="tm-tl-h" className="tm__panel-title tm__panel-title--inline">Attack activity · {intervalLabel}</h2>
        <div className="tm__tl-actions">
          <button type="button" className="tm__btn tm__btn--small" onClick={() => setPlayIndex(playIndex === null ? 0 : null)} disabled={!series?.timestamps?.length}>
            {playIndex === null ? '▶ Play' : '■ Stop'}
          </button>
          {!isMobile && <button type="button" className="tm__btn tm__btn--ghost tm__btn--small" onClick={() => setTimelineOpen(false)}>✕ Collapse</button>}
        </div>
      </div>
      {series?.timestamps?.length ? (
        <>
          <div className="tm__tl-axis" aria-hidden="true">
            {series.timestamps.map((ts, i) => {
              const n = series.timestamps.length
              const every = Math.max(1, Math.ceil(n / (isMobile ? 3 : 6)))
              return (i % every === 0 && i / n < (isMobile ? 0.5 : 0.82)) ? <span key={ts} style={{ left: `${(i / n) * 100}%` }}>{fmtTick(ts, series.agg)}</span> : null
            })}
            <span className="tm__tl-now" style={{ right: 0 }}>{playIndex === null ? 'Latest' : `Replay · ${fmtTick(series.timestamps[playIndex], series.agg)}`}</span>
          </div>
          <div className="tm__tl-rows">
            {types.map((t) => {
              const values = series.byType?.[t.key] || []
              const max = Math.max(...values, 0.000001)
              return (
                <div key={t.key} className={`tm__tl-row${active[t.key] ? '' : ' is-off'}`}>
                  <span className="tm__tl-label">{t.label}</span>
                  <div className="tm__tl-bars">
                    {values.map((v, i) => (
                      <span key={i} className={`tm__tl-bar${playIndex === i ? ' is-current' : ''}${playIndex !== null && i > playIndex ? ' is-future' : ''}`} style={{ height: `${Math.max(v > 0 ? 6 : 0, (v / max) * 100)}%` }} />
                    ))}
                  </div>
                </div>
              )
            })}
            {playIndex !== null && <span className="tm__tl-playhead" style={{ left: `calc(var(--tm-tl-label) + (100% - var(--tm-tl-label)) * ${(playIndex + 0.5) / series.timestamps.length})` }} aria-hidden="true" />}
          </div>
          <p className="tm__fine">
            Relative attack volume per type from Cloudflare Radar ({series.agg === '1d' ? 'daily' : series.agg === '1h' ? 'hourly' : '15-minute'} buckets; each row on its own scale). Latest data {fmtLocal(iv?.lastUpdated)}.
            {playIndex !== null && ' Replaying: arc pace and type mix follow each bucket; country pairs are for the whole interval.'}
          </p>
        </>
      ) : <p className="tm__empty">Timeline data is not available yet for this interval.</p>}
    </section>
  )

  const railPanel = (
    <aside className={`tm__rail${railOpen ? '' : ' is-collapsed'}${sheet === 'data' ? ' is-open' : ''}`} aria-label="Threat statistics">
      <h2 className="tm__rail-title">Live Cyber Threat Map</h2>
      {!isMobile && (
        <label className="tm__interval">
          <span className="tm__label">Statistics interval</span>
          <select className="tm__select" value={intervalKey} onChange={(e) => { setIntervalKey(e.target.value); setPlayIndex(null) }}>
            {intervals.map((i) => <option key={i.key} value={i.key}>{i.label}</option>)}
          </select>
        </label>
      )}
      <section className="tm__panel">
        <h3 className="tm__panel-title">Top attackers</h3>
        <RankList rows={topAttackers} empty="No Cloudflare data for this interval yet." />
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Top attacked</h3>
        <RankList rows={topAttacked} empty="No Cloudflare data for this interval yet." />
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Top attack types</h3>
        <RankList rows={typeRows.filter((r) => r.v > 0)} empty="No attack-type mix for this interval yet." />
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Top application weaknesses</h3>
        <RankList rows={(map?.nvd?.cwe48h || []).map((c) => ({ key: c.id, name: c.name, v: c.count }))} unit="count" empty="No NVD data." />
        <p className="tm__fine">Weakness types in CVEs NIST published in the last 48 hours, by count.</p>
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Top scanned ports</h3>
        <div className="tm__ports">
          {(map?.dshield?.ports || []).map((p, i) => (
            <span key={p.port} className={`tm__port tm__port--${Math.min(i, 4)}`} title={`${p.records?.toLocaleString('en-US')} reports`}>{p.port}</span>
          ))}
        </div>
        <p className="tm__fine">Most-probed ports reported by SANS DShield sensors{map?.dshield?.portsDate ? ` on ${map.dshield.portsDate}` : ''}.</p>
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Confirmed exploited</h3>
        <div className="tm__stats">
          <div><span className="tm__stat">{map?.kev?.total?.toLocaleString('en-US') ?? '—'}</span><span className="tm__stat-label">in CISA&rsquo;s catalog</span></div>
          <div><span className="tm__stat">{map?.kev?.added7d ?? '—'}</span><span className="tm__stat-label">added in 7 days</span></div>
          <div><span className="tm__stat">{map?.kev?.added30d ?? '—'}</span><span className="tm__stat-label">added in 30 days</span></div>
        </div>
      </section>
      <section className="tm__panel">
        <h3 className="tm__panel-title">Data freshness</h3>
        <ul className="tm__fresh">
          <li><span>Cloudflare Radar</span><Badge state={cfState} /><small>Fetched {fmtLocal(cf?.fetchedAt)} · data through {fmtLocal(iv?.lastUpdated)}</small></li>
          <li><span>SANS DShield</span><Badge state={freshness(map?.providers?.dshield?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.dshield?.fetchedAt)}</small></li>
          <li><span>NIST NVD</span><Badge state={freshness(map?.providers?.nvd?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.nvd?.fetchedAt)}</small></li>
          <li><span>CISA KEV</span><Badge state={freshness(map?.providers?.cisa_kev?.fetchedAt, now)} /><small>Fetched {fmtLocal(map?.providers?.cisa_kev?.fetchedAt)}</small></li>
        </ul>
        <p className="tm__fine">The map rebuilds with fresh data about every 30 minutes. Cloudflare&rsquo;s aggregates themselves run an hour or two behind real time. ThreatFox and Recent Breaches stay off pending licensing.</p>
      </section>
    </aside>
  )

  return (
    <div className={`tm${railOpen ? '' : ' tm--rail-collapsed'}${timelineOpen ? '' : ' tm--tl-collapsed'}`}>
      <div className="tm__stage" ref={stageRef}>
        <div className="tm__map" style={!isMobile && railOpen ? { right: RAIL_W } : undefined}
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <svg className="tm__svg" viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} preserveAspectRatio={view.fit === 'slice' ? 'xMidYMid slice' : 'xMidYMid meet'} role="img" aria-label="World map of attack activity">
            <path className="tm__graticule" d={GRATICULE} />
            <g>
              {COUNTRY_PATHS.map((c) => (
                <path
                  key={c.id + c.name}
                  ref={(el) => { if (el && c.id !== 'undefined') countryEls.current.set(c.id, el) }}
                  className="tm__country"
                  d={c.d}
                  onMouseEnter={() => setHover({ id: c.id, name: c.name })}
                  onMouseLeave={() => setHover(null)}
                />
              ))}
            </g>
          </svg>
          <canvas className="tm__canvas" ref={canvasRef} aria-hidden="true" />
          {hoverInfo && !isMobile && (
            <div className="tm__chip" role="status">
              <strong>{hoverInfo.name}</strong>
              <span>{hoverInfo.origin ? `Origin of ${hoverInfo.origin.v.toFixed(1)} % of attacks` : 'Not a top-10 origin'}</span>
              <span>{hoverInfo.target ? `Target of ${hoverInfo.target.v.toFixed(1)} %` : 'Not a top-10 target'}</span>
            </div>
          )}
        </div>

        <div className="tm__brand">
          <span className="tm__brand-name">Offline Theory</span>
          <span className="tm__brand-sub">Live Cyber Threat Map</span>
          <span className="tm__brand-note">Powered by public threat data · refreshed every 30 minutes</span>
          <span className="tm__brand-status">
            <span className={`tm__dot tm__dot--${cfState.toLowerCase()}`} aria-hidden="true" />
            {cfState === 'LIVE' ? 'Live' : cfState === 'RECENT' ? 'Recent' : cfState === 'STALE' ? 'Delayed' : 'Offline'} · data through {fmtLocal(iv?.lastUpdated, { month: undefined, day: undefined })}
            {map?.dshield?.infocon && ` · InfoCon ${map.dshield.infocon}`}
          </span>
        </div>

        <div className="tm__top-actions">
          <Link className="tm__btn tm__btn--solid" to="/news">Latest breach news</Link>
          <button type="button" className="tm__btn" onClick={() => setShowAbout(true)}>How this map works</button>
        </div>

        {isMobile && (
          <button type="button" className={`tm__btn tm__filter-btn${sheet === 'filter' ? ' is-active' : ''}`} onClick={() => setSheet(sheet === 'filter' ? null : 'filter')} aria-expanded={sheet === 'filter'}>
            <span aria-hidden="true">☰</span> Filter attacks
          </button>
        )}

        {typesPanel}

        {!isMobile && (
          <section className="tm__panel tm__alerts" aria-labelledby="tm-alerts-h">
            <h2 id="tm-alerts-h" className="tm__panel-title">Threat alerts</h2>
            <ul>
              {alerts.map((a) => (
                <li key={a.slug}><Link to={`/article/${a.slug}`}><span aria-hidden="true">↗</span> {a.title}</Link></li>
              ))}
            </ul>
          </section>
        )}

        {!isMobile && !timelineOpen && (
          <button type="button" className="tm__btn tm__btn--small tm__tl-show" onClick={() => setTimelineOpen(true)}>Show timeline</button>
        )}
        {timelinePanel}

        {!isMobile && (
          <button type="button" className="tm__rail-toggle" onClick={() => setRailOpen((v) => !v)} aria-expanded={railOpen}>
            {railOpen ? '✕ Collapse' : 'Statistics'}
          </button>
        )}
        {railPanel}

        {isMobile && (
          <nav className="tm__mobile-bar" aria-label="Map panels">
            <button type="button" className={sheet === 'timeline' ? 'is-active' : ''} onClick={() => setSheet(sheet === 'timeline' ? null : 'timeline')}>Timeline</button>
            <button type="button" className={sheet === 'data' ? 'is-active' : ''} onClick={() => setSheet(sheet === 'data' ? null : 'data')}>Data</button>
            <button type="button" onClick={() => setShowAbout(true)}>About</button>
          </nav>
        )}

        {loadError && <p className="tm__error">Threat data could not be loaded ({loadError}). Retrying every 5 minutes.</p>}

        {showAbout && (
          <div className="tm__modal" role="dialog" aria-modal="true" aria-labelledby="tm-about-h" onClick={() => setShowAbout(false)}>
            <div className="tm__modal-card" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="tm__modal-close" onClick={() => setShowAbout(false)} aria-label="Close">✕</button>
              <h2 id="tm-about-h" className="tm__panel-title">How this map works</h2>
              <p>Each moving line is drawn from <a href="https://radar.cloudflare.com/security/application-layer" target="_blank" rel="noopener noreferrer">Cloudflare Radar</a>&rsquo;s published Layer 7 attack data: which countries attacks come from and go to, as shares of all mitigated attack traffic, and how the mix of attack types and overall volume change over time. Busier country pairs and types fire more often. Countries light up when a line lands.</p>
              <p>The lines are a visualization of those aggregated shares, not a feed of individual attacks. Cloudflare publishes country pairs per type only for DDoS, so web, bot, blocked-source and API lines use the all-attack country pairs split by each type&rsquo;s share.</p>
              <p>Line styles: web attacks solid white, DDoS heavy white, bots dashed, blocked sources dotted, API abuse dash-dot. Scanner rings are top scanning sources reported by <a href="https://isc.sans.edu/" target="_blank" rel="noopener noreferrer">SANS DShield</a> sensors; DShield publishes no targets, so they have no lines.</p>
              <p>The site rebuilds with fresh data about every 30 minutes. Cloudflare&rsquo;s aggregates run an hour or two behind real time, and the freshness badges say how old each source is. LIVE means fetched in the last 45 minutes, RECENT within 3 hours, STALE beyond that.</p>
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
          {' · '}DShield data: commercial use with attribution; not for resale. Arcs visualize aggregated shares, not individual attacks. ThreatFox and Recent Breaches are disabled pending licensing.
        </p>
      </div>
    </div>
  )
}

function bumpHeat(e, id) {
  if (!id) return
  e.heat.set(id, Math.min(4, (e.heat.get(id) || 0) + 1))
}
