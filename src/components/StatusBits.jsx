// Small shared pieces for the status pages: level pills, the verdict
// banner and the 12-hour report chart. Text labels only, no brand artwork.
import { LEVEL_LABEL } from '../data/statusServices.js'

export function LevelPill({ level, children }) {
  return <span className={'st-pill st-pill--' + (level || 'unknown')}>{children || LEVEL_LABEL[level] || 'Unknown'}</span>
}

const VERDICT_WORD = { down: 'Down', problems: 'Problems', reports: 'User reports', maintenance: 'Maintenance', up: 'Up', unknown: 'Unknown' }

export function VerdictBanner({ name, verdict }) {
  const state = verdict?.state || 'unknown'
  return (
    <section className={'st-verdict st-verdict--' + state} aria-live="polite">
      <p className="label st-verdict__kicker">Is {name} down?</p>
      <p className="st-verdict__word">{VERDICT_WORD[state]}</p>
      <p className="st-verdict__headline serif-head">{verdict?.headline}</p>
      {verdict?.note && <p className="st-verdict__note">{verdict.note}</p>}
    </section>
  )
}

/** 12-hour bar chart of real report counts in 15-minute buckets, with the normal rate as a line. */
export function ReportChart({ series, baselinePerHour, enoughHistory }) {
  if (!series?.length) return null
  const W = 720, H = 160, P = 24
  const perBucketNormal = enoughHistory && baselinePerHour != null ? baselinePerHour / 4 : null
  const max = Math.max(1, ...series.map((d) => d.count), perBucketNormal || 0)
  const bw = (W - P) / series.length
  const y = (v) => H - P - (v / max) * (H - P * 1.5)
  const total = series.reduce((a, d) => a + d.count, 0)
  const fmt = (iso) => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
  return (
    <figure className="st-chart">
      <svg viewBox={'0 0 ' + W + ' ' + H} role="img" aria-label={'Reports in the last 12 hours: ' + total + ' in total, in 15-minute intervals'}>
        <line x1={P} x2={W} y1={H - P} y2={H - P} className="st-chart__axis" />
        {series.map((d, i) => (
          <rect key={d.t} x={P + i * bw + 1} width={Math.max(1, bw - 2)} y={y(d.count)} height={H - P - y(d.count)} className="st-chart__bar">
            <title>{fmt(d.t) + ': ' + d.count + ' report' + (d.count === 1 ? '' : 's')}</title>
          </rect>
        ))}
        {perBucketNormal != null && (
          <line x1={P} x2={W} y1={y(perBucketNormal)} y2={y(perBucketNormal)} className="st-chart__normal" />
        )}
        <text x={P} y={H - 6} className="st-chart__tick">{fmt(series[0].t)}</text>
        <text x={W} y={H - 6} textAnchor="end" className="st-chart__tick">now</text>
        <text x={P - 4} y={y(max) + 4} textAnchor="end" className="st-chart__tick">{max}</text>
        <text x={P - 4} y={H - P} textAnchor="end" className="st-chart__tick">0</text>
      </svg>
      <figcaption className="st-chart__cap">
        Reader reports in 15-minute intervals over the last 12 hours ({total} in total).
        {perBucketNormal != null ? ' The dashed line is the normal rate for this service.' : ' A normal-rate line appears once 24 hours of reports have been collected.'}
      </figcaption>
    </figure>
  )
}
