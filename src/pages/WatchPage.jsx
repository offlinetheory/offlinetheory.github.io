import { useEffect, useMemo, useState } from 'react'
import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import WatchRow from '../components/WatchRow.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta } from '../hooks/useMeta.js'
import {
  filterAdvisories,
  formatDateTime,
  isStale,
  isDueSoon,
  daysSince,
  useWatchListFeed,
  vendorCounts,
} from '../data/watch.js'
import './WatchPage.css'

const PAGE_SIZE = 25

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

  // The page opens on a slim index (everything rows, stats and filters need).
  // Descriptions live only in the full feed, so it is fetched in the background
  // as soon as someone clicks into the search box, and searches use it once it arrives.
  const advisories = useMemo(() => full?.advisories || feed?.advisories || [], [full, feed])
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
  const hasFilters = q.trim() !== '' || vendor !== 'all' || severity !== 'all' || date !== 'all' || ransomwareOnly

  const clearFilters = () => {
    setQ(''); setVendor('all'); setSeverity('all'); setDate('all'); setRansomwareOnly(false); setShown(PAGE_SIZE)
  }

  return (
    <div className="watch-page">
      <PageHeader
        kicker="Intelligence feed"
        title="The Watch"
        description="Known exploited vulnerabilities, tracked as they happen. Most entries come from the CISA Known Exploited Vulnerabilities catalog, with CVSS scores from NVD where available. A small number of curated vendor advisories cover critical or exploited vulnerabilities not yet in the catalog. Nothing here is invented."
      >
        <p className="watch-page__links">
          <Link className="btn btn--ghost" to="/watch/daily-signal">Read The Daily Signal</Link>
          <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}watch/advisories.json`} target="_blank" rel="noreferrer">JSON feed</a>
        </p>
      </PageHeader>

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

          <dl className="watch-stats">
            <div><dt className="label">Tracked advisories</dt><dd>{stats.total}</dd></div>
            <div><dt className="label">Added in the last 7 days</dt><dd>{stats.new7}</dd></div>
            <div><dt className="label">Fix due within 7 days</dt><dd>{stats.dueSoon}</dd></div>
            <div><dt className="label">Known ransomware use</dt><dd>{stats.ransomware}</dd></div>
          </dl>

          <form className="watch-filters" onSubmit={(e) => e.preventDefault()}>
            <label className="watch-filters__search">
              <span className="label">Search</span>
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
              <span className="label">Vendor</span>
              <select value={vendor} onChange={(e) => { setVendor(e.target.value); setShown(PAGE_SIZE) }} aria-label="Filter by vendor">
                <option value="all">All vendors</option>
                {vendors.map(([name, count]) => (
                  <option key={name} value={name}>{name} ({count})</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Severity</span>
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
              <span className="label">Date added</span>
              <select value={date} onChange={(e) => { setDate(e.target.value); setShown(PAGE_SIZE) }} aria-label="Filter by date added">
                <option value="all">All time</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="due-soon">Fix due soon</option>
              </select>
            </label>
            <label>
              <span className="label">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort advisories">
                <option value="newest">Newest first</option>
                <option value="due">Fix due soonest</option>
                <option value="cvss">Highest CVSS first</option>
              </select>
            </label>
            <label className="watch-filters__check">
              <input
                type="checkbox"
                checked={ransomwareOnly}
                onChange={(e) => { setRansomwareOnly(e.target.checked); setShown(PAGE_SIZE) }}
              />
              <span>Known ransomware use only</span>
            </label>
          </form>

          <p className="watch-count meta">
            {filtered.length} {filtered.length === 1 ? 'advisory' : 'advisories'}
            {hasFilters && ' match these filters'}
            {' '} / Last updated {formatDateTime(feed.generatedAt)}
          </p>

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
              <div className="watch-list">
                {visible.map((a, i) => <WatchRow key={a.cveId} advisory={a} index={i + 1} />)}
              </div>
              {filtered.length > shown && (
                <p className="watch-more">
                  <button type="button" className="btn" onClick={() => setShown((s) => s + PAGE_SIZE)}>
                    Show more ({filtered.length - shown} remaining)
                  </button>
                </p>
              )}
            </>
          )}

          <p className="watch-source">
            Source: CISA Known Exploited Vulnerabilities catalog ({feed.catalogVersion || 'version not stated'}),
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
