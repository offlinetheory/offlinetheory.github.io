import { useEffect, useMemo, useState } from 'react'
import { Link } from '../components/SlashLink.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta } from '../hooks/useMeta.js'
import {
  exploitationLabel,
  filterAdvisories,
  formatDate,
  formatDateTime,
  isStale,
  isDueSoon,
  daysSince,
  severityOf,
  useWatchListFeed,
  vendorCounts,
} from '../data/watch.js'
import './WatchPage.css'

const PAGE_SIZE = 25
const SECTIONS = [
  ['CRITICAL', 'Critical'],
  ['HIGH', 'High'],
  ['MEDIUM', 'Medium'],
  ['LOW', 'Low'],
  ['Not scored', 'Not scored'],
]

function stackedDate(iso) {
  if (!iso || iso.length < 10) return { top: '—', bottom: '' }
  return { top: `${iso.slice(8, 10)}.${iso.slice(5, 7)}`, bottom: iso.slice(2, 4) }
}

function periodLabel(iso) {
  const d = iso ? new Date(iso) : null
  if (!d || Number.isNaN(d.getTime())) return 'The Watch'
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function FluxumRow({ advisory: a }) {
  const severity = severityOf(a)
  const date = stackedDate(a.dateAdded)
  return (
    <article className="wf-row" data-severity={severity}>
      <div className="wf-thumb" aria-hidden="true">
        <b>{a.cvss ? a.cvss.baseScore.toFixed(1) : '—'}</b>
        <span>{a.cvss ? `CVSS ${severity}` : 'CVSS not available'}</span>
      </div>
      <div className="wf-date">
        {date.top}
        <span>{date.bottom}</span>
        <span className="wf-date__sr">Added {formatDate(a.dateAdded)}</span>
      </div>
      <div className="wf-main">
        <p className="wf-cve">{a.cveId}</p>
        <h3>
          <Link to={`/watch/${a.cveId}`}>
            {a.vulnerabilityName || 'Vulnerability name not provided in the source'}
          </Link>
        </h3>
        <div className="wf-chips">
          {a.vendor && <span>{a.vendor}</span>}
          <span>{a.product || 'Product not stated'}</span>
          {a.knownRansomwareCampaignUse && <span>Known ransomware use</span>}
          {a.dueDate && <span>Fix due {formatDate(a.dueDate)}</span>}
        </div>
      </div>
      <div className="wf-desc">
        <p>{a.description || 'Description is in the full feed and loads with this page. Open the advisory for the complete record.'}</p>
        <p className="wf-source-line">{exploitationLabel(a)}</p>
      </div>
    </article>
  )
}

export default function WatchPage() {
  const { status, data: feed, full, error, retry, loadFull } = useWatchListFeed()
  const [q, setQ] = useState('')
  const [vendor, setVendor] = useState('all')
  const [severity, setSeverity] = useState('all')
  const [date, setDate] = useState('all')
  const [ransomwareOnly, setRansomwareOnly] = useState(false)
  const [sort, setSort] = useState('newest')
  const [shown, setShown] = useState(PAGE_SIZE)

  useMeta({
    title: 'The Watch',
    description: 'Known exploited vulnerabilities with CVSS scores, fixes and official sources, updated hourly from the CISA KEV catalog.',
  })

  // Fluxum rows carry the description column, which lives only in the full
  // feed. The slim index paints first, then the full feed loads behind it
  // and descriptions fill in. Search uses it as soon as it arrives.
  const advisories = useMemo(() => full?.advisories || feed?.advisories || [], [full, feed])
  useEffect(() => { if (status === 'ready') loadFull() }, [status, loadFull])
  useEffect(() => { if (q.trim() !== '') loadFull() }, [q, loadFull])
  const vendors = useMemo(() => vendorCounts(advisories), [advisories])
  const filtered = useMemo(
    () => filterAdvisories(advisories, { q, vendor, severity, date, ransomwareOnly, sort }),
    [advisories, q, vendor, severity, date, ransomwareOnly, sort],
  )
  const stats = useMemo(() => ({
    total: advisories.length,
    new7: advisories.filter((a) => { const d = daysSince(a.dateAdded); return d !== null && d <= 7 }).length,
    dueSoon: advisories.filter((a) => isDueSoon(a)).length,
    ransomware: advisories.filter((a) => a.knownRansomwareCampaignUse).length,
  }), [advisories])

  const stale = feed ? isStale(feed.generatedAt) : false
  const visible = filtered.slice(0, shown)
  const grouped = SECTIONS
    .map(([key, label]) => [key, label, visible.filter((a) => severityOf(a) === key)])
    .filter(([, , rows]) => rows.length > 0)
  const hasFilters = q.trim() !== '' || vendor !== 'all' || severity !== 'all' || date !== 'all' || ransomwareOnly

  const clearFilters = () => {
    setQ(''); setVendor('all'); setSeverity('all'); setDate('all'); setRansomwareOnly(false); setShown(PAGE_SIZE)
  }

  return (
    <div className="watch-page wf">
      <div className="wf-top">
        <p className="wf-logo">
          Offline Theory
          <span>The Watch</span>
        </p>
        <p className="watch-page__links">
          <Link className="btn btn--ghost" to="/watch/daily-signal">Read The Daily Signal</Link>
          <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}watch/advisories.json`} target="_blank" rel="noreferrer">JSON feed</a>
        </p>
      </div>

      <div className="wf-period">
        <p className="wf-period__left">
          Advisories tracked
          <small>
            Known exploited vulnerabilities, tracked as they happen. Most entries come from the
            CISA Known Exploited Vulnerabilities catalog, with CVSS scores from NVD where
            available. A small number of curated vendor advisories cover critical or exploited
            vulnerabilities not yet in the catalog. Nothing here is invented.
          </small>
        </p>
        <h1>{feed ? periodLabel(feed.generatedAt) : 'The Watch'}</h1>
      </div>

      {status === 'loading' && (
        <div className="watch-state" role="status" aria-live="polite">
          <p className="watch-state__title serif-head">Loading the feed.</p>
          <p className="watch-state__body">Fetching the latest advisories from the intelligence feed.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="watch-state watch-state--error" role="alert">
          <p className="watch-state__title serif-head">The feed could not be loaded.</p>
          <p className="watch-state__body">
            The advisory data did not load{error ? ` (${error.message})` : ''}. Check your connection and try again.
            No advisories are shown because none could be verified.
          </p>
          <button type="button" className="btn" onClick={retry}>Try again</button>
        </div>
      )}

      {status === 'ready' && feed && (
        <>
          {stale && (
            <div className="watch-stale" role="status">
              <p className="watch-stale__title">This data is stale.</p>
              <p>
                The feed was last updated {formatDateTime(feed.generatedAt)} and is older than the expected
                hourly refresh. The entries below are the last verified data, not live. Check back shortly.
              </p>
            </div>
          )}

          <dl className="wf-stats">
            <div><dd>{stats.total.toLocaleString('en-US')}</dd><dt>Tracked advisories</dt></div>
            <div><dd>{stats.new7.toLocaleString('en-US')}</dd><dt>Added in the last 7 days</dt></div>
            <div><dd>{stats.dueSoon.toLocaleString('en-US')}</dd><dt>Fix due within 7 days</dt></div>
            <div><dd>{stats.ransomware.toLocaleString('en-US')}</dd><dt>Known ransomware use</dt></div>
          </dl>

          <form className="wf-filters" onSubmit={(e) => e.preventDefault()}>
            <label className="wf-filters__search">
              <span>Search</span>
              <input
                type="search"
                value={q}
                onFocus={loadFull}
                onChange={(e) => { setQ(e.target.value); setShown(PAGE_SIZE) }}
                placeholder="CVE, vendor, product, keyword"
                aria-label="Search advisories"
              />
            </label>
            <label>
              <span>Vendor</span>
              <select value={vendor} onChange={(e) => { setVendor(e.target.value); setShown(PAGE_SIZE) }} aria-label="Filter by vendor">
                <option value="all">All vendors</option>
                {vendors.map(([name, count]) => (
                  <option key={name} value={name}>{name} ({count})</option>
                ))}
              </select>
            </label>
            <label>
              <span>Severity</span>
              <select value={severity} onChange={(e) => { setSeverity(e.target.value); setShown(PAGE_SIZE) }} aria-label="Filter by severity">
                <option value="all">All severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
                <option value="Not scored">Not scored</option>
              </select>
            </label>
            <label>
              <span>Date added</span>
              <select value={date} onChange={(e) => { setDate(e.target.value); setShown(PAGE_SIZE) }} aria-label="Filter by date added">
                <option value="all">All time</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="due-soon">Fix due soon</option>
              </select>
            </label>
            <label>
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort advisories">
                <option value="newest">Newest first</option>
                <option value="due">Fix due soonest</option>
                <option value="cvss">Highest CVSS first</option>
              </select>
            </label>
            <label className="wf-filters__check">
              <input
                type="checkbox"
                checked={ransomwareOnly}
                onChange={(e) => { setRansomwareOnly(e.target.checked); setShown(PAGE_SIZE) }}
              />
              <span>Known ransomware use only</span>
            </label>
            <p className="wf-count" role="status">
              {filtered.length.toLocaleString('en-US')} {filtered.length === 1 ? 'advisory' : 'advisories'}
              {hasFilters && ' match these filters'}
              {' '} / Last updated {formatDateTime(feed.generatedAt)}
            </p>
          </form>

          {filtered.length === 0 ? (
            <div className="watch-state" role="status">
              <p className="watch-state__title serif-head">No advisories match.</p>
              <p className="watch-state__body">
                Nothing in the feed matches this search and these filters. Try a different CVE, vendor, or
                keyword, or clear the filters to see the full feed.
              </p>
              <button type="button" className="btn btn--ghost" onClick={clearFilters}>Clear search and filters</button>
            </div>
          ) : (
            <>
              {grouped.map(([key, label, rows], sectionIndex) => (
                <section key={key} aria-label={`${label} severity advisories`}>
                  <div className={`wf-section-head${sectionIndex === 0 ? ' first' : ''}`}>
                    <p>{rows.length} shown</p>
                    <h2>{label}</h2>
                  </div>
                  <div className="wf-list">
                    {rows.map((a) => <FluxumRow key={a.cveId} advisory={a} />)}
                  </div>
                </section>
              ))}
              {filtered.length > shown && (
                <p className="watch-more">
                  <button type="button" className="btn" onClick={() => setShown((s) => s + PAGE_SIZE)}>
                    Show more ({(filtered.length - shown).toLocaleString('en-US')} remaining)
                  </button>
                </p>
              )}
            </>
          )}

          <p className="wf-note">
            <b>Source.</b> CISA Known Exploited Vulnerabilities catalog ({feed.catalogVersion || 'version not stated'}),
            released {formatDateTime(feed.catalogDateReleased)}, plus curated vendor advisories for critical or
            exploited vulnerabilities not yet in the catalog. CVSS scores from NVD where available.
            Entries without a score were not yet enriched, never estimated. Feed generated {formatDateTime(feed.generatedAt)}.
          </p>
        </>
      )}

      <div className="watch-page__newsletter"><Newsletter compact /></div>
    </div>
  )
}
