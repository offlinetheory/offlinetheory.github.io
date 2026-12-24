import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link as RouterLink, withSlash } from '../SlashLink.jsx'
import { answerQuery, QUICK_PROMPTS, STATE_LABELS, VOLT_LINES } from '../../lib/voltEngine.js'
import idle from '../../assets/volt/volt-idle.webp'
import observing from '../../assets/volt/volt-observing.webp'
import thinking from '../../assets/volt/volt-thinking.webp'
import alert from '../../assets/volt/volt-alert.webp'
import verified from '../../assets/volt/volt-verified.webp'
import offline from '../../assets/volt/volt-offline.webp'
import idleDark from '../../assets/volt/volt-idle-dark.webp'
import observingDark from '../../assets/volt/volt-observing-dark.webp'
import thinkingDark from '../../assets/volt/volt-thinking-dark.webp'
import alertDark from '../../assets/volt/volt-alert-dark.webp'
import verifiedDark from '../../assets/volt/volt-verified-dark.webp'
import offlineDark from '../../assets/volt/volt-offline-dark.webp'
import logoLight from '../../assets/volt/volt-logo-light.webp'
import logoDark from '../../assets/volt/volt-logo-dark.webp'
import './VoltBot.css'

const ART = {
  light: { idle, observing, thinking, alert, verified, offline },
  dark: { idle: idleDark, observing: observingDark, thinking: thinkingDark, alert: alertDark, verified: verifiedDark, offline: offlineDark },
}
const STATES = ['idle', 'observing', 'thinking', 'alert', 'verified', 'offline']

const THINK_MS = 450
const CLOSE_MS = 850

function useDarkSurface() {
  const { pathname } = useLocation()
  const threatMap = pathname.replace(/\/+$/, '') === '/threat-map'
  // The standalone homepage (space.html) shows its Threat Map view in place,
  // as section#threat-page.open, without changing the URL.
  const readSpace = () => {
    if (typeof document === 'undefined') return { threat: false, landing: false }
    const threat = !!document.querySelector('#threat-page.open')
    const stage = !!document.querySelector('.stage')
    const anyOpen = !!document.querySelector('[id$="-page"].open, [id$="page"].open')
    return { threat, landing: stage && !anyOpen, view: stage && anyOpen && !threat }
  }
  const [space, setSpace] = useState(readSpace)
  useEffect(() => {
    if (!document.querySelector('.stage')) return undefined
    const update = () => setSpace((prev) => {
      const next = readSpace()
      return prev.threat === next.threat && prev.landing === next.landing && prev.view === next.view ? prev : next
    })
    update()
    const mo = new MutationObserver(update)
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true })
    return () => mo.disconnect()
  }, [])
  const spaceThreat = space.threat
  const spaceLanding = space.landing
  const spaceView = !!space.view
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return { dark: threatMap || spaceThreat || systemDark, threat: threatMap || spaceThreat, landing: spaceLanding, view: spaceView }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  )
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

function Portrait({ state, dark, compact = false }) {
  const art = dark ? ART.dark : ART.light
  return (
    <div className={`volt-portrait volt-portrait--${state}${compact ? ' volt-portrait--compact' : ''}`} aria-hidden="true">
      {STATES.map((s) => (
        <img
          key={s}
          src={art[s]}
          alt=""
          width="523"
          height="560"
          decoding="async"
          className={`volt-portrait__img${s === state ? ' is-active' : ''}`}
          draggable="false"
        />
      ))}
    </div>
  )
}

// Inside the React app, links use the router. On the standalone homepage
// there is no router, so links are plain anchors to the same addresses.
function ResultLink({ link, onNavigate, standalone = false }) {
  const body = (
    <>
      <span className="volt-link__meta">
        <span>{link.kind}</span>
        {link.date && <span>{link.date}</span>}
      </span>
      <span className="volt-link__title">{link.title}</span>
      <span className="volt-link__arrow" aria-hidden="true">→</span>
    </>
  )
  if (link.external) {
    return <a className="volt-link" href={link.href}>{body}</a>
  }
  if (standalone) return <a className="volt-link" href={withSlash(link.href)}>{body}</a>
  return <RouterLink className="volt-link" to={link.href} onClick={onNavigate}>{body}</RouterLink>
}

// The homepage embeds the live Threat Map in an iframe; the outer page
// carries its own Volt, so skip rendering inside any iframe.
const IS_EMBEDDED = (() => {
  try { return typeof window !== 'undefined' && window.self !== window.top } catch { return true }
})()

export default function VoltBot({ standalone = false }) {
  const { dark, threat: onThreat, landing: onLanding, view: onSpaceView } = useDarkSurface()
  const reduced = useReducedMotion()
  const location = useLocation()
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [hover, setHover] = useState(false)
  const [state, setState] = useState('observing')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const launcherRef = useRef(null)
  const returnFocus = useRef(false)
  const inputRef = useRef(null)
  const panelRef = useRef(null)
  const logRef = useRef(null)
  const timers = useRef([])
  const msgId = useRef(0)

  const later = useCallback((fn, ms) => {
    const t = setTimeout(fn, ms)
    timers.current.push(t)
    return t
  }, [])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const openPanel = () => {
    timers.current.forEach(clearTimeout)
    setClosing(false)
    setOpen(true)
    setState('observing')
  }

  const closePanel = useCallback(() => {
    if (!open || closing) return
    setClosing(true)
    setState('offline')
    later(() => {
      setOpen(false)
      setClosing(false)
      setHover(false)
      returnFocus.current = true
    }, reduced ? 150 : CLOSE_MS)
  }, [open, closing, later, reduced])

  // Return focus to the launcher once it is back on the page after closing.
  useEffect(() => {
    if (!open && returnFocus.current) {
      returnFocus.current = false
      launcherRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open && !closing) inputRef.current?.focus({ preventScroll: true })
  }, [open, closing])

  // Escape closes from anywhere while open.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); closePanel() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, closePanel])

  // Keep the newest message in view.
  useEffect(() => {
    const el = logRef.current
    if (!el) return
    const replies = el.querySelectorAll('.volt-msg--volt[data-reply]')
    const last = replies[replies.length - 1]
    if (last && state !== 'thinking') {
      el.scrollTop = Math.max(0, last.offsetTop - el.offsetTop - 8)
    } else {
      el.scrollTop = el.scrollHeight
    }
  }, [messages, state])

  const ask = (raw) => {
    const q = String(raw || '').trim()
    if (!q || state === 'thinking' || closing) return
    const id = ++msgId.current
    setMessages((m) => [...m, { id: `u${id}`, role: 'user', text: q }])
    setInput('')
    setState('thinking')
    later(() => {
      const res = answerQuery(q)
      setMessages((m) => [...m, { id: `v${id}`, role: 'volt', ...res }])
      setState(res.state)
    }, reduced ? 120 : THINK_MS)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    ask(input)
  }

  const launcherState = hover ? 'observing' : 'idle'
  const shownState = closing ? 'offline' : state

  if (IS_EMBEDDED) return null

  return (
    <div className={`volt${dark ? ' volt--dark' : ''}${open ? ' volt--open' : ''}${onThreat ? ' volt--threat' : ''}${onLanding ? ' volt--landing' : ''}${onSpaceView ? ' volt--space-view' : ''}`} data-volt-state={open ? shownState : launcherState}>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className={`volt-launcher volt-launcher--${launcherState}`}
          aria-expanded="false"
          aria-controls={panelId}
          aria-label="Ask Volt, the Offline Theory guide"
          onClick={openPanel}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
        >
          <span className="volt-launcher__art"><Portrait state={launcherState} dark={dark} compact /></span>
          <span className="volt-launcher__text">
            <span className="volt-launcher__name">Volt</span>
            <span className="volt-launcher__label">{STATE_LABELS[launcherState]}</span>
          </span>
        </button>
      )}

      {open && (
        <section
          ref={panelRef}
          id={panelId}
          className={`volt-panel${closing ? ' is-closing' : ''}`}
          role="dialog"
          aria-modal="false"
          aria-label="Volt, the Offline Theory guide"
        >
          <header className="volt-head">
            <img className="volt-head__logo" src={dark ? logoDark : logoLight} alt="Volt" width="283" height="240" />
            <div className="volt-head__id">
              <span className="volt-head__kicker">Offline Theory · Guide</span>
              <span className="volt-head__state" aria-live="polite">
                <span className="volt-head__dot" aria-hidden="true" />
                {STATE_LABELS[shownState]}
              </span>
            </div>
            <button type="button" className="volt-head__close" onClick={closePanel} aria-label="Close Volt">
              <span aria-hidden="true">Close</span>
              <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
          </header>

          <div className={`volt-stage volt-stage--${shownState}`}>
            <span className="volt-stage__index" aria-hidden="true">0{STATES.indexOf(shownState) + 1}</span>
            <Portrait state={shownState} dark={dark} />
            <span className="volt-stage__caption" aria-hidden="true">{STATE_LABELS[shownState]}</span>
            <span className="volt-stage__rule" aria-hidden="true" />
          </div>

          <div className="volt-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
            <div className="volt-msg volt-msg--volt">
              <p className="volt-msg__text volt-msg__text--lead">{VOLT_LINES.greeting}</p>
            </div>
            {messages.length === 0 && (
              <div className="volt-chips" aria-label="Suggested questions">
                {QUICK_PROMPTS.map((p) => (
                  <button key={p} type="button" className="volt-chip" onClick={() => ask(p)}>{p}</button>
                ))}
              </div>
            )}
            {messages.map((m) => (
              m.role === 'user' ? (
                <div key={m.id} data-reply="" className="volt-msg volt-msg--user">
                  <span className="volt-msg__who">You</span>
                  <p className="volt-msg__text">{m.text}</p>
                </div>
              ) : (
                <div key={m.id} data-reply="" className={`volt-msg volt-msg--volt volt-msg--${m.state}`}>
                  <span className="volt-msg__who">Volt</span>
                  <p className="volt-msg__text">{m.text}</p>
                  {m.steps?.length > 0 && (
                    <ol className="volt-steps">
                      {m.steps.map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                  )}
                  {m.links?.length > 0 && (
                    <ul className="volt-links">
                      {m.links.map((l) => (
                        <li key={l.href + l.title}><ResultLink standalone={standalone} link={l} onNavigate={() => { if (location.pathname !== l.href) closePanel() }} /></li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            ))}
            {state === 'thinking' && !closing && (
              <div className="volt-msg volt-msg--volt volt-msg--thinking">
                <span className="volt-msg__who">Volt</span>
                <p className="volt-msg__text volt-msg__text--muted">Checking the wire<span className="volt-ellipsis" aria-hidden="true">…</span></p>
              </div>
            )}
            {closing && (
              <div className="volt-msg volt-msg--volt">
                <p className="volt-msg__text volt-msg__text--muted">{VOLT_LINES.signoff}</p>
              </div>
            )}
          </div>

          <form className="volt-form" onSubmit={onSubmit}>
            <label className="volt-sr" htmlFor={`${panelId}-input`}>Ask Volt about a breach, guide or page</label>
            <input
              id={`${panelId}-input`}
              ref={inputRef}
              className="volt-input"
              type="text"
              autoComplete="off"
              placeholder="Ask about a breach, a guide, the map"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={240}
            />
            <button type="submit" className="volt-send" disabled={!input.trim() || state === 'thinking'} aria-label="Send question">
              <span>Ask</span><span aria-hidden="true">→</span>
            </button>
          </form>
          <footer className="volt-foot">
            <span>Answers from offlinetheory.org only</span>
            <span>{VOLT_LINES.signoff}</span>
          </footer>
        </section>
      )}
    </div>
  )
}
