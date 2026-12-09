import { Link } from 'react-router-dom'
import { formatDate, severityOf } from '../data/watch.js'
import { Arrow } from './Icons.jsx'
import './WatchRow.css'

/** Advisory list row for THE WATCH. Monochrome, editorial, same grid
    language as ArticleRow: number, body, and a severity block. */
export default function WatchRow({ advisory: a, index }) {
  const severity = severityOf(a)
  const sevClass = `watch-row__sev watch-row__sev--${severity.toLowerCase().replace(' ', '-')}`
  return (
    <article className="watch-row">
      <Link to={`/watch/${a.cveId}`} className="watch-row__link">
        {index != null && <span className="watch-row__num meta">{String(index).padStart(2, '0')}</span>}
        <span className="watch-row__body">
          <span className="meta">
            {a.vendor ? `${a.vendor} / ` : ''}{a.product || 'Product not stated'} / Added {formatDate(a.dateAdded)}
          </span>
          <span className="watch-row__cve">{a.cveId}</span>
          <span className="watch-row__title serif-head">{a.vulnerabilityName || 'Vulnerability name not provided in the source'}</span>
          <span className="watch-row__flags meta">
            {a.knownRansomwareCampaignUse && <span className="watch-row__flag">Known ransomware use</span>}
            {a.dueDate && <span>Fix due {formatDate(a.dueDate)}</span>}
            <span>Details <Arrow /></span>
          </span>
        </span>
        <span className="watch-row__score">
          <span className={sevClass}>{severity}</span>
          <span className="watch-row__cvss">{a.cvss ? `CVSS ${a.cvss.baseScore}` : 'CVSS not available'}</span>
        </span>
      </Link>
    </article>
  )
}
