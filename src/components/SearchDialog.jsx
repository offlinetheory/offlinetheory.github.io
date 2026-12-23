import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from './SlashLink.jsx'
import { listedArticles, formatDate } from '../data/articles.js'
import { getSection } from '../data/sections.js'
import './SearchDialog.css'

const PAGES = [
  ['Home', '/', 'Offline Theory'],
  ['News', '/news', 'Section'], ['Analysis', '/analysis', 'Section'], ['Tools', '/tools', 'Section'],
  ['Threat Map', '/threat-map', 'Live map'], ['The Watch', '/watch', 'Advisories'],
  ['Daily Signal', '/watch/daily-signal', 'The Watch'], ['Learn', '/learn', 'Guides and training'],
  ['Services', '/services', 'REMEDY BLACKOUT AFTERHOURS PRECINCT CryptKey Trace xJ9'],
  ['About', '/about', 'Offline Theory'], ['Support', '/support', 'Offline Theory'],
  ['Disclosure', '/disclosure', 'Offline Theory'], ['Work with me', '/work-with-me', 'Services'],
  ['Privacy', '/privacy', 'Offline Theory'],
].map(([title, to, section]) => ({ title, to, section, date: '' }))

function Highlight({ text, query }) {
  const q = query.trim()
  if (!q) return text
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return text
  return <>{text.slice(0, i)}<strong>{text.slice(i, i + q.length)}</strong>{text.slice(i + q.length)}</>
}

export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null); const inputRef = useRef(null)
  const [q, setQ] = useState(''); const [watch, setWatch] = useState([]); const [active, setActive] = useState(0)
  useEffect(() => {
    const d = ref.current; if (!d) return
    if (open && !d.open) { d.showModal(); setTimeout(() => inputRef.current?.focus(), 0) }
    if (!open && d.open) d.close()
  }, [open])
  useEffect(() => {
    if (!open || watch.length) return
    fetch(`${import.meta.env.BASE_URL}watch/advisories-lite.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((feed) => { if (feed?.advisories) setWatch(feed.advisories) })
      .catch(() => {})
  }, [open, watch.length])
  const results = useMemo(() => {
    const query = q.trim().toLowerCase()
    const articles = listedArticles().map((a) => ({
      title: a.title, to: `/article/${a.slug}`,
      section: a.section === 'guides' || a.section === 'awareness-training' ? 'Learn' : (getSection(a.section)?.name || a.section),
      date: formatDate(a.date), hay: `${a.title} ${a.dek} ${(a.tags || []).join(' ')}`,
    }))
    const advisories = watch.map((a) => ({
      title: `${a.cveId} ${a.vendor || ''} ${a.product || ''}`.trim(), to: `/watch/${a.cveId}`,
      section: 'The Watch', date: a.dateAdded || '', hay: `${a.cveId} ${a.vendor} ${a.product} ${a.vulnerabilityName}`,
    }))
    const all = [...PAGES.map((x) => ({ ...x, hay: `${x.title} ${x.section}` })), ...articles, ...advisories]
    if (!query) return all.slice(0, 30)
    return all.filter((x) => x.hay.toLowerCase().includes(query)).slice(0, 40)
  }, [q, watch])
  useEffect(() => { setActive(0) }, [q])
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && results[active]) { e.preventDefault(); ref.current?.querySelectorAll('.search-dialog__card a')[active]?.click() }
  }
  useEffect(() => { ref.current?.querySelectorAll('.search-dialog__card a')[active]?.scrollIntoView({ block: 'nearest' }) }, [active])
  return (
    <dialog ref={ref} className="search-dialog" aria-label="Search Offline Theory" onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={onKeyDown}
      onClick={(e) => { if (e.target === ref.current) onClose() }}>
      <div className="search-dialog__inner">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="search-dialog__pill">
          <svg className="search-dialog__mag" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
          <label htmlFor="site-search" className="sr-only">Search pages, articles and advisories</label>
          <input ref={inputRef} id="site-search" type="search" placeholder="Search pages, articles, advisories" value={q}
            onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search"
            role="combobox" aria-expanded="true" aria-controls="search-results" aria-activedescendant={results[active] ? `search-result-${active}` : undefined} />
          <button type="button" className="search-dialog__x"
            aria-label={q ? 'Clear search' : 'Close search'}
            onClick={() => { if (q) { setQ(''); inputRef.current?.focus() } else onClose() }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
          </button>
        </form>
        <div className="search-dialog__card" aria-live="polite">
          <p className="search-dialog__count">{q.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Search / Index'}</p>
          {results.length === 0 && <p className="search-dialog__empty">No matches. Try a page, article, vendor, or CVE.</p>}
          <ul id="search-results" role="listbox">
            {results.map((r, i) => (
              <li key={`${r.to}-${r.title}`} id={`search-result-${i}`} role="option" aria-selected={i === active}>
                <Link to={r.to} onClick={onClose}
                  className={i === active ? 'is-active' : undefined}
                  onMouseEnter={() => setActive(i)}>
                  <span className="search-dialog__text">
                    <span className="search-dialog__section">{r.section}{r.date ? ` / ${r.date}` : ''}</span>
                    <span className="search-dialog__title"><Highlight text={r.title} query={q} /></span>
                  </span>
                  <span className="search-dialog__arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  )
}
