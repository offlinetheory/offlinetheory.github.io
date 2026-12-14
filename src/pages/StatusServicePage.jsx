import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from '../components/SlashLink.jsx'
import NotFound from './NotFound.jsx'
import { LevelPill, ReportChart, VerdictBanner } from '../components/StatusBits.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { siteOrigin } from '../hooks/useMeta.js'
import { useServiceStatus, useComments, sendReport, sendComment, sendFlag, timeAgo, formatWhen } from '../data/statusApi.js'
import { getStatusService, REPORT_CATEGORIES, STATUS_SERVICES, statusDescription, statusFaq, statusFaqJsonLd, statusTitle } from '../data/statusServices.js'
import './StatusPage.css'

export default function StatusServicePage() {
  const { slug } = useParams()
  const service = getStatusService(slug)
  if (!service) return <NotFound />
  return <ServiceStatus key={service.slug} service={service} />
}

function ServiceStatus({ service }) {
  useMeta({
    title: statusTitle(service),
    description: statusDescription(service),
    jsonLd: statusFaqJsonLd(service, siteOrigin() + '/status/' + service.slug + '/'),
  })
  const { status, data, error, reload } = useServiceStatus(service.slug)
  const official = data?.official
  const crowd = data?.crowd
  const others = STATUS_SERVICES.filter((s) => s.category === service.category && s.slug !== service.slug)

  return (
    <div className="st-page">
      <nav className="st-crumbs label" aria-label="Breadcrumb"><Link to="/status">Is It Down?</Link> <span aria-hidden="true">/</span> {service.name}</nav>
      <h1 className="st-title serif-head">Is {service.name} down?</h1>
      <p className="st-about">{service.about}</p>

      {status === 'loading' && <div className="st-state" role="status"><p className="serif-head st-state__title">Checking {service.name}'s official status.</p></div>}
      {status === 'error' && (
        <div className="st-state" role="alert">
          <p className="serif-head st-state__title">Live status could not be loaded.</p>
          <p className="st-state__body">The status service did not respond{error ? ' (' + error.message + ')' : ''}. Check the <a href={service.statusUrl} target="_blank" rel="noopener noreferrer">official {service.name} status page</a> directly.</p>
          <button type="button" className="btn" onClick={reload}>Try again</button>
        </div>
      )}

      {data && (
        <>
          <VerdictBanner name={service.name} verdict={data.verdict} />

          <section className="st-split">
            <div className="st-panel">
              <h2 className="label st-panel__title">Official status</h2>
              <p className="st-official">
                <LevelPill level={official.level} />
                <span className="st-official__label">{official.ok ? official.label : 'The official feed could not be read right now.'}</span>
              </p>
              <p className="st-meta">
                Source: <a href={service.statusUrl} target="_blank" rel="noopener noreferrer">{service.statusUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>
                {' '}· checked {timeAgo(official.fetchedAt)}
              </p>
              {official.components?.length > 0 && (
                <ul className="st-components">
                  {official.components.map((c, i) => (
                    <li key={c.name + i}><span>{c.name}</span><LevelPill level={c.level} /></li>
                  ))}
                </ul>
              )}
            </div>

            <div className="st-panel">
              <h2 className="label st-panel__title">Reader reports</h2>
              {crowd?.enabled ? (
                <>
                  <dl className="st-stats">
                    <div><dt className="label">Last hour</dt><dd>{crowd.lastHour}</dd></div>
                    <div>
                      <dt className="label">Normal per hour</dt>
                      <dd>{crowd.enoughHistory ? crowd.baselinePerHour : <span className="st-stats__na">Not enough data yet</span>}</dd>
                    </div>
                  </dl>
                  {!crowd.enoughHistory && <p className="st-meta">Collecting since {formatWhen(crowd.since)}. A normal rate needs 24 hours of history ({crowd.historyHours} so far).</p>}
                  <ReportChart series={crowd.series} baselinePerHour={crowd.baselinePerHour} enoughHistory={crowd.enoughHistory} />
                  <Categories categories={crowd.categories} />
                  <ReportButton service={service} onDone={reload} />
                </>
              ) : (
                <p className="st-empty">{crowd?.error || 'Reader reports are not being collected yet. The verdict above uses the official status only.'}</p>
              )}
            </div>
          </section>

          <section className="st-section" aria-labelledby="st-incidents">
            <h2 id="st-incidents" className="st-section__title serif-head">Recent incidents</h2>
            {official.incidents?.length ? (
              <ol className="st-incidents">
                {official.incidents.map((i) => (
                  <li key={i.id || i.title}>
                    <p className="st-incidents__head">
                      <LevelPill level={i.resolvedAt || i.level === 'operational' ? 'operational' : i.level}>{i.resolvedAt ? 'Resolved' : i.kind === 'notice' ? 'Notice' : i.status || 'Ongoing'}</LevelPill>
                      <a href={i.url} target="_blank" rel="noopener noreferrer" className="serif-head">{i.title}</a>
                    </p>
                    <p className="st-meta">
                      {i.startedAt ? 'Started ' + formatWhen(i.startedAt) : ''}
                      {i.resolvedAt ? ' · resolved ' + formatWhen(i.resolvedAt) : ''}
                      {i.affected?.length ? ' · affects ' + i.affected.slice(0, 6).join(', ') + (i.affected.length > 6 ? '…' : '') : ''}
                    </p>
                    {i.update && <p className="st-incidents__body">{i.update}</p>}
                  </li>
                ))}
              </ol>
            ) : <p className="st-empty">{official.ok ? 'The official feed lists no recent incidents.' : 'Incidents are unavailable because the official feed could not be read.'}</p>}
          </section>

          <Comments service={service} enabled={Boolean(crowd?.enabled)} />
        </>
      )}

      <section className="st-section" aria-labelledby="st-todo">
        <h2 id="st-todo" className="st-section__title serif-head">What to do if {service.name} is down</h2>
        <ul className="st-todo">{service.whatToDo.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="st-section" aria-labelledby="st-faq">
        <h2 id="st-faq" className="st-section__title serif-head">FAQ</h2>
        <div className="st-faq">
          {statusFaq(service).map((f) => (
            <details key={f.q}><summary className="serif-head">{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="st-section" aria-label="Related services">
          <h2 className="label st-cat">More {service.category.toLowerCase()}</h2>
          <ul className="st-related">{others.map((s) => <li key={s.slug}><Link to={'/status/' + s.slug}>Is {s.name} down?</Link></li>)}</ul>
        </section>
      )}

      <p className="st-source">Offline Theory is not affiliated with {service.name}. The name is used only to identify the service. Official status is read from {service.name}'s public status page; reader reports are counted by Offline Theory.</p>
    </div>
  )
}

function Categories({ categories }) {
  const entries = Object.entries(categories || {}).sort((a, b) => b[1] - a[1])
  if (!entries.length) return null
  const total = entries.reduce((a, [, n]) => a + n, 0)
  return (
    <div className="st-cats">
      <p className="label">What readers report (about the last hour)</p>
      <ul>
        {entries.map(([id, n]) => {
          const label = REPORT_CATEGORIES.find((c) => c.id === id)?.label || id
          return <li key={id}><span>{label}</span><span>{n} ({Math.round((n / total) * 100)}%)</span></li>
        })}
      </ul>
    </div>
  )
}

function ReportButton({ service, onDone }) {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState('')
  const [state, setState] = useState({ busy: false, msg: '', ok: false })
  const submit = async (e) => {
    e.preventDefault()
    if (!category) { setState({ busy: false, msg: 'Pick the kind of problem first.', ok: false }); return }
    setState({ busy: true, msg: '', ok: false })
    try {
      await sendReport(service.slug, category)
      setState({ busy: false, msg: 'Thanks. Your report is counted.', ok: true })
      setOpen(false)
      onDone?.()
    } catch (err) {
      setState({ busy: false, msg: err.message, ok: false })
    }
  }
  return (
    <div className="st-report">
      {!open && !state.ok && <button type="button" className="btn" onClick={() => setOpen(true)}>I have a problem with {service.name} too</button>}
      {open && (
        <form onSubmit={submit} className="st-report__form">
          <fieldset>
            <legend className="label">What is going wrong?</legend>
            {REPORT_CATEGORIES.map((c) => (
              <label key={c.id}><input type="radio" name="category" value={c.id} checked={category === c.id} onChange={() => setCategory(c.id)} /> {c.label}</label>
            ))}
          </fieldset>
          <div className="st-report__actions">
            <button type="submit" className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send report'}</button>
            <button type="button" className="btn btn--ghost" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      )}
      {state.msg && <p className={'st-report__msg' + (state.ok ? ' is-ok' : '')} role="status">{state.msg}</p>}
      <p className="st-meta">Reports are anonymous. Your network address is turned into a one-way code that expires, used only to stop repeat reports.</p>
    </div>
  )
}

function Comments({ service, enabled }) {
  const { data, reload } = useComments(service.slug)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [website, setWebsite] = useState('')
  const [state, setState] = useState({ busy: false, msg: '', ok: false })
  const [flagged, setFlagged] = useState({})
  if (!enabled && !data?.enabled) return null
  const submit = async (e) => {
    e.preventDefault()
    setState({ busy: true, msg: '', ok: false })
    try {
      await sendComment(service.slug, name, text, website)
      setText('')
      setState({ busy: false, msg: 'Posted.', ok: true })
      reload()
    } catch (err) { setState({ busy: false, msg: err.message, ok: false }) }
  }
  const flag = async (id) => {
    try { await sendFlag(service.slug, id); setFlagged((f) => ({ ...f, [id]: true })) } catch { setFlagged((f) => ({ ...f, [id]: 'error' })) }
  }
  const comments = data?.comments || []
  return (
    <section className="st-section" aria-labelledby="st-comments">
      <h2 id="st-comments" className="st-section__title serif-head">Comments</h2>
      <form className="st-comment-form" onSubmit={submit}>
        <label><span className="label">Name (optional)</span><input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} autoComplete="off" /></label>
        <label><span className="label">What are you seeing?</span><textarea value={text} required minLength={3} maxLength={500} rows={3} onChange={(e) => setText(e.target.value)} /></label>
        <label className="st-hp" aria-hidden="true">Website<input tabIndex={-1} value={website} onChange={(e) => setWebsite(e.target.value)} autoComplete="off" /></label>
        <div className="st-report__actions">
          <button type="submit" className="btn" disabled={state.busy || text.trim().length < 3}>{state.busy ? 'Posting…' : 'Post comment'}</button>
          <span className="st-meta">{text.length}/500 · no links or personal details. Comments are hidden after several flags.</span>
        </div>
        {state.msg && <p className={'st-report__msg' + (state.ok ? ' is-ok' : '')} role="status">{state.msg}</p>}
      </form>
      {comments.length === 0 ? <p className="st-empty">No comments yet.</p> : (
        <ol className="st-comments">
          {comments.map((c) => (
            <li key={c.id}>
              <p className="st-comments__head"><strong>{c.name}</strong> <span className="st-meta">{timeAgo(c.at)}</span></p>
              <p className="st-comments__text">{c.text}</p>
              <button type="button" className="st-flag" disabled={Boolean(flagged[c.id])} onClick={() => flag(c.id)}>
                {flagged[c.id] === true ? 'Flagged' : flagged[c.id] === 'error' ? 'Could not flag' : 'Flag'}
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
