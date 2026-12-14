import { useMemo } from 'react'
import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { LevelPill } from '../components/StatusBits.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { useStatusIndex, timeAgo } from '../data/statusApi.js'
import { STATUS_SERVICES, STATUS_INDEX_DESC, STATUS_INDEX_TITLE, statusCategories } from '../data/statusServices.js'
import './StatusPage.css'

const RANK = { down: 5, problems: 4, reports: 3, maintenance: 1, up: 0, unknown: 0 }

export default function StatusIndexPage() {
  useMeta({ title: STATUS_INDEX_TITLE, description: STATUS_INDEX_DESC })
  const { status, data, error, reload } = useStatusIndex()
  const bySlug = useMemo(() => Object.fromEntries((data?.services || []).map((s) => [s.slug, s])), [data])

  const problems = useMemo(() => (data?.services || [])
    .filter((s) => RANK[s.verdict.state] >= 3)
    .sort((a, b) => RANK[b.verdict.state] - RANK[a.verdict.state] || (b.crowd?.lastHour || 0) - (a.crowd?.lastHour || 0)), [data])
  const mostReported = useMemo(() => (data?.services || [])
    .filter((s) => (s.crowd?.lastHour || 0) > 0)
    .sort((a, b) => b.crowd.lastHour - a.crowd.lastHour)
    .slice(0, 8), [data])

  return (
    <div className="st-page">
      <PageHeader kicker="Live status" title="Is It Down?" description="The official status of the security and infrastructure services people rely on, plus what readers are reporting right now.">
        <p className="st-header__note">
          Each verdict uses the provider's own public status feed. Reader reports are counted and compared with a normal rate; they never replace the official status.
        </p>
      </PageHeader>

      {status === 'loading' && <div className="st-state" role="status"><p className="serif-head st-state__title">Checking official status pages.</p></div>}
      {status === 'error' && (
        <div className="st-state" role="alert">
          <p className="serif-head st-state__title">Live status could not be loaded.</p>
          <p className="st-state__body">The status service did not respond{error ? ' (' + error.message + ')' : ''}. The official status pages are linked below.</p>
          <button type="button" className="btn" onClick={reload}>Try again</button>
        </div>
      )}

      {data && (
        <section className="st-section" aria-labelledby="st-now">
          <h2 id="st-now" className="st-section__title serif-head">Problems right now</h2>
          {problems.length === 0 ? (
            <p className="st-empty">No tracked service reports an outage, and no service has reader reports above its normal rate. Checked {timeAgo(data.generatedAt)}.</p>
          ) : (
            <ol className="st-rank">
              {problems.map((s) => (
                <li key={s.slug}>
                  <Link to={'/status/' + s.slug}><span className="st-rank__name serif-head">{s.name}</span></Link>
                  <LevelPill level={s.official.level} />
                  <span className="st-rank__why">{s.verdict.headline}</span>
                </li>
              ))}
            </ol>
          )}
          {data.crowdEnabled && (
            <>
              <h3 className="label st-sub">Most reported in the last hour</h3>
              {mostReported.length === 0
                ? <p className="st-empty">No reader reports in the last hour.</p>
                : <ol className="st-mini">{mostReported.map((s) => <li key={s.slug}><Link to={'/status/' + s.slug}>{s.name}</Link> <span>{s.crowd.lastHour} report{s.crowd.lastHour === 1 ? '' : 's'}</span></li>)}</ol>}
            </>
          )}
          {!data.crowdEnabled && <p className="st-empty">Reader reports are not being collected yet, so verdicts use official status only.</p>}
        </section>
      )}

      {statusCategories().map((cat) => (
        <section key={cat} className="st-section" aria-label={cat}>
          <h2 className="label st-cat">{cat}</h2>
          <ul className="st-grid">
            {STATUS_SERVICES.filter((s) => s.category === cat).map((s) => {
              const live = bySlug[s.slug]
              return (
                <li key={s.slug} className="st-card">
                  <Link to={'/status/' + s.slug} className="st-card__link">
                    <span className="st-card__name serif-head">Is {s.name} down?</span>
                    <span className="st-card__row">
                      {live ? <LevelPill level={live.official.level}>{live.official.label || undefined}</LevelPill> : <span className="st-card__muted">{status === 'loading' ? 'Checking…' : 'Status unavailable'}</span>}
                    </span>
                    {live?.crowd && <span className="st-card__muted">{live.crowd.lastHour} reader report{live.crowd.lastHour === 1 ? '' : 's'} in the last hour</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <p className="st-source">
        Official statuses come from each provider's public status page and are re-read about once a minute. Offline Theory is not affiliated with these companies; names are used only to identify their services.
      </p>
    </div>
  )
}
