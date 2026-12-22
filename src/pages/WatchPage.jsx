import { useEffect, useMemo, useState } from 'react'
import { Link } from '../components/SlashLink.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { filterAdvisories, formatDateTime, isDueSoon, isStale, severityOf, useWatchListFeed } from '../data/watch.js'
import './WatchPage.css'

const GROUPS = [
  ['critical', 'Critical', 'red', (a) => severityOf(a) === 'CRITICAL'],
  ['high', 'High', 'orange', (a) => severityOf(a) === 'HIGH'],
  ['medium', 'Medium', 'yellow', (a) => severityOf(a) === 'MEDIUM'],
  ['ransomware', 'Ransomware', 'red', (a) => a.knownRansomwareCampaignUse],
  ['due', 'Due Soon', 'blue', (a) => isDueSoon(a)],
]
const PER_BAND = 6

export default function WatchPage() {
  const { status, data: feed, full, error, retry, loadFull } = useWatchListFeed()
  const [q, setQ] = useState(''); const [ransomwareOnly, setRansomwareOnly] = useState(false); const [page, setPage] = useState(1)
  useMeta({ title: 'The Watch', description: 'Known exploited vulnerabilities with CVSS scores, fixes and official sources, updated hourly from the CISA KEV catalog.' })
  const advisories = useMemo(() => full?.advisories || feed?.advisories || [], [full, feed])
  useEffect(() => { if (status === 'ready') loadFull() }, [status, loadFull])
  const filtered = useMemo(() => filterAdvisories(advisories, { q, vendor: 'all', severity: 'all', date: 'all', ransomwareOnly, sort: 'newest' }), [advisories, q, ransomwareOnly])
  const grouped = GROUPS.map(([key, label, color, test]) => ({ key, label, color, rows: filtered.filter(test) })).filter((g) => g.rows.length)
  const maxRows = Math.max(0, ...grouped.map((g) => g.rows.length))
  const pages = Math.max(1, Math.ceil(maxRows / (PER_BAND * 2)))
  const current = Math.min(page, pages)
  const bandRows = (g, band) => g.rows.slice((current - 1) * PER_BAND * 2 + band * PER_BAND, (current - 1) * PER_BAND * 2 + (band + 1) * PER_BAND)
  const clear = () => { setQ(''); setRansomwareOnly(false); setPage(1) }
  const month = feed ? new Date(feed.generatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : ''
  return (
    <section className="watch-timetable" aria-label="The Watch timetable">
      <div className="watch-micro">
        <span>Offline Theory · Known exploited vulnerabilities</span>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>Search <input type="search" value={q} onFocus={loadFull} placeholder="CVE, vendor, product"
            onChange={(e) => { setQ(e.target.value); setPage(1) }} aria-label="Search advisories" /></label>
          <button type="button" className={ransomwareOnly ? 'is-on' : ''} onClick={() => { setRansomwareOnly(!ransomwareOnly); setPage(1) }}>Ransomware</button>
          <button type="button" onClick={clear}>Clear</button>
          <span>{filtered.length.toLocaleString()} shown</span>
          <button type="button" disabled={current <= 1} onClick={() => setPage(current - 1)} aria-label="Previous page">←</button>
          <span>{current} / {pages}</span>
          <button type="button" disabled={current >= pages} onClick={() => setPage(current + 1)} aria-label="Next page">→</button>
        </form>
      </div>
      <div className="watch-title-row">
        <div>
          <h1>Timetable</h1>
          {feed && <p>Known exploited vulnerabilities by severity. Updated {formatDateTime(feed.generatedAt)}.{isStale(feed.generatedAt) ? ' This feed is stale.' : ''}</p>}
        </div>
        <p className="watch-mark">The<br />Watch<br />Daily<br />Signal</p>
      </div>
      {status === 'loading' && <p className="watch-state" role="status">Loading the feed.</p>}
      {status === 'error' && (
        <div className="watch-state" role="alert"><p>The feed could not be loaded{error ? ` (${error.message})` : ''}.</p>
        <button type="button" onClick={retry}>Try again</button></div>
      )}
      {status === 'ready' && grouped.length === 0 && <p className="watch-state">No advisories match.</p>}
      {status === 'ready' && [0, 1].map((band) => {
        const cols = grouped.map((g) => ({ ...g, shown: bandRows(g, band) })).filter((g) => g.shown.length)
        if (!cols.length) return null
        return (
          <div className="watch-band" key={band} style={{ '--cols': cols.length }}>
            {cols.map((g, i) => (
              <section key={g.key} className={`watch-col watch-col--${g.color}`} style={{ marginTop: `${[0, 54, 8, 62, 14][i % 5]}px` }}>
                <div className="watch-bar"><span /></div>
                <h2>{g.label}<small>{g.shown.length} / {g.rows.length.toLocaleString()}</small></h2>
                <ol>
                  {g.shown.map((a) => (
                    <li key={`${g.key}-${a.cveId}`}>
                      <Link to={`/watch/${a.cveId}`}>
                        <span>{a.dateAdded ? `${a.dateAdded.slice(5, 7)}/${a.dateAdded.slice(8, 10)}` : ''} {a.cvss?.baseScore?.toFixed(1) || ''}</span>
                        <strong>{a.vendor || a.product || a.cveId}<small>{a.cveId}</small>
                        {a.knownRansomwareCampaignUse && <em>Ransom</em>}</strong>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        )
      })}
      {status === 'ready' && feed && (
        <footer className="watch-strip">
          <span><b>{new Date(feed.generatedAt).getDate()}</b>{month}</span>
          <span><b>K</b>{advisories.length.toLocaleString()} tracked</span>
          <span><b>R</b>{advisories.filter((a) => a.knownRansomwareCampaignUse).length.toLocaleString()} ransomware</span>
          <span><b>S</b>CISA KEV · NVD CVSS · <Link to="/watch/daily-signal">Daily Signal</Link> · <a href={`${import.meta.env.BASE_URL}watch/advisories.json`} target="_blank" rel="noreferrer">JSON</a></span>
          <Link className="watch-home" to="/">Home</Link>
        </footer>
      )}
    </section>
  )
}
