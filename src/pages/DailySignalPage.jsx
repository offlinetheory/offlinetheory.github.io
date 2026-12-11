import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import WatchRow from '../components/WatchRow.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { DAILY_SIGNAL_URL, formatDate, formatDateTime, useWatchJson } from '../data/watch.js'
import './DailySignalPage.css'

function SignalList({ title, items, empty }) {
  return (
    <section className="signal-section">
      <h2 className="label col-label">{title} ({items.length})</h2>
      {items.length === 0 ? (
        <p className="signal-empty">{empty}</p>
      ) : (
        <div className="signal-list">
          {items.map((a, i) => <WatchRow key={a.cveId} advisory={a} index={i + 1} />)}
        </div>
      )}
    </section>
  )
}

export default function DailySignalPage() {
  const { status, data: signal, error, retry } = useWatchJson(DAILY_SIGNAL_URL)

  useMeta({
    title: 'The Daily Signal',
    description: 'A consolidated daily intelligence briefing from The Watch: what is new, what changed, what is most urgent, and what to do today.',
  })

  return (
    <div className="signal-page">
      <PageHeader
        kicker="The Watch / Daily briefing"
        title="The Daily Signal"
        description="What is new, what changed, what is most urgent, and what to do today. Generated from the same verified advisory feed as The Watch, never written by hand."
      >
        <p className="signal-page__links">
          <Link className="btn btn--ghost" to="/watch">Open The Watch</Link>
          <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}watch/daily-signal.json`} target="_blank" rel="noreferrer">JSON feed</a>
        </p>
      </PageHeader>

      {status === 'loading' && (
        <div className="watch-state" role="status" aria-live="polite">
          <p className="watch-state__title serif-head">Loading the briefing.</p>
          <p className="watch-state__body">Compiling today’s signal from the advisory feed.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="watch-state watch-state--error" role="alert">
          <p className="watch-state__title serif-head">The briefing could not be loaded.</p>
          <p className="watch-state__body">
            The daily signal data did not load{error ? ` (${error.message})` : ''}. Try again, or open the full feed.
          </p>
          <p>
            <button type="button" className="btn" onClick={retry}>Try again</button>
            {' '}
            <Link className="btn btn--ghost" to="/watch">Back to The Watch</Link>
          </p>
        </div>
      )}

      {status === 'ready' && signal && (
        <>
          <p className="signal-date meta">
            Briefing for {formatDate(signal.date)} / Generated {formatDateTime(signal.generatedAt)}
          </p>

          <dl className="watch-stats">
            <div><dt className="label">New today</dt><dd>{signal.summary.newToday}</dd></div>
            <div><dt className="label">Updated today</dt><dd>{signal.summary.updatedToday}</dd></div>
            <div><dt className="label">Fix due soon</dt><dd>{signal.summary.dueSoon}</dd></div>
            <div><dt className="label">Most urgent</dt><dd>{signal.summary.urgent}</dd></div>
          </dl>

          <section className="signal-section signal-actions">
            <h2 className="label col-label">
              What to do today
              {signal.summary.urgent > signal.actionsToday.length && ` (showing the ${signal.actionsToday.length} most urgent of ${signal.summary.urgent})`}
            </h2>
            {signal.actionsToday.length === 0 ? (
              <p className="signal-empty">
                Nothing is marked most urgent today. The standing advice holds: apply the fixes whose
                due dates are nearest, and check the full feed for anything affecting your systems.
              </p>
            ) : (
              <ol className="signal-actions__list">
                {signal.actionsToday.map((a) => (
                  <li key={a.cveId}>
                    <Link to={`/watch/${a.cveId}`} className="signal-actions__cve">{a.cveId}</Link>
                    <span className="signal-actions__who">{a.vendor} {a.product}</span>
                    {a.dueDate && <span className="meta">Fix due {formatDate(a.dueDate)}</span>}
                    <span className="signal-actions__action">
                      {a.requiredAction && a.requiredAction.length > 280
                        ? `${a.requiredAction.slice(0, 280).trim()} …`
                        : (a.requiredAction || 'No required action stated in the source advisory.')}
                    </span>
                    <span className="signal-actions__links">
                      {a.vendorSourceUrl && <a href={a.vendorSourceUrl} target="_blank" rel="noreferrer">Vendor advisory</a>}
                      <a href={a.nvdUrl} target="_blank" rel="noreferrer">NVD</a>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <SignalList title="New today" items={signal.newToday} empty="No new advisories were added today." />
          <SignalList title="Updated today" items={signal.updatedToday} empty="No advisories were revised today." />
          <SignalList title="Fix due soon" items={signal.dueSoon} empty="No tracked fixes are due in the next 7 days." />

          <p className="watch-source">
            Source: CISA Known Exploited Vulnerabilities catalog and curated vendor advisories,
            enriched with NVD CVSS data where available.
            This briefing is generated from the feed, not written by hand. Full feed: The Watch.
          </p>
        </>
      )}

      <div className="signal-page__newsletter"><Newsletter compact /></div>
    </div>
  )
}
