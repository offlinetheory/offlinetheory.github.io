import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from './SlashLink.jsx'
import { listedArticles, formatDate } from '../data/articles.js'
import { getSection } from '../data/sections.js'
import { CloseIcon, Arrow } from './Icons.jsx'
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

export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null); const inputRef = useRef(null)
  const [q, setQ] = useState(''); const [watch, setWatch] = useState([])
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
  return (
    <dialog ref={ref} className="search-dialog" aria-label="Search Offline Theory" onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); onClose() } }}
      onClick={(e) => { if (e.target === ref.current) onClose() }}>
      <div className="search-dialog__inner">
        <div className="search-dialog__top">
          <p className="label">Search / Index</p>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search"><CloseIcon /></button>
        </div>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="search-dialog__form">
          <label htmlFor="site-search" className="sr-only">Search pages, articles and advisories</label>
          <input ref={inputRef} id="site-search" type="search" placeholder="Search pages, articles, advisories" value={q}
            onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
          {q && (
            <button type="button" className="search-dialog__clear"
              onClick={() => { setQ(''); inputRef.current?.focus() }}>Clear</button>
          )}
        </form>
        <div className="search-dialog__results" aria-live="polite">
          <p className="meta">{q.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : `${results.length} indexed`}</p>
          {results.length === 0 && <p className="search-dialog__empty">No matches. Try a page, article, vendor, or CVE.</p>}
          <ul>
            {results.map((r, i) => (
              <li key={`${r.to}-${r.title}`}>
                <Link to={r.to} onClick={onClose}>
                  <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                  <span><span className="meta">{r.section}{r.date ? ` / ${r.date}` : ''}</span><br />
                  <span className="search-dialog__title">{r.title}</span></span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  )
}
