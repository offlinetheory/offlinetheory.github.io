import { useParams } from 'react-router-dom'
import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta } from '../hooks/useMeta.js'
import {
  WATCH_FEED_URL,
  exploitationLabel,
  formatDate,
  formatDateTime,
  severityOf,
  useWatchJson,
} from '../data/watch.js'
import './WatchDetailPage.css'

export default function WatchDetailPage() {
  const { cveId } = useParams()
  const { status, data: feed, error, retry } = useWatchJson(WATCH_FEED_URL)
  const advisory = feed?.advisories?.find((a) => a.cveId.toLowerCase() === (cveId || '').toLowerCase())

  useMeta({
    title: advisory ? `${advisory.cveId} / ${advisory.vendor || ''} ${advisory.product || ''}`.trim() : 'Advisory',
    description: advisory
      ? `${advisory.cveId}: ${advisory.vulnerabilityName || ''} ${exploitationLabel(advisory)} — tracked by The Watch.`
      : 'An advisory tracked by The Watch.',
  })

  return (
    <div className="watch-detail">
      {status === 'loading' && (
        <div className="watch-state" role="status" aria-live="polite">
          <p className="watch-state__title serif-head">Loading the advisory.</p>
          <p className="watch-state__body">Fetching the advisory record.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="watch-state watch-state--error" role="alert">
          <p className="watch-state__title serif-head">The advisory could not be loaded.</p>
          <p className="watch-state__body">
            The advisory data did not load{error ? ` (${error.message})` : ''}. Try again, or return to the feed.
          </p>
          <p>
            <button type="button" className="btn" onClick={retry}>Try again</button>
            {' '}
            <Link className="btn btn--ghost" to="/watch">Back to The Watch</Link>
          </p>
        </div>
      )}

      {status === 'ready' && feed && !advisory && (
        <div className="watch-state" role="status">
          <p className="watch-state__title serif-head">{cveId} is not in the feed.</p>
          <p className="watch-state__body">
            This CVE is not in the tracked feed. It may not be a known exploited vulnerability,
            or the feed may not have picked it up yet. Check the spelling, or search the feed.
          </p>
          <Link className="btn" to="/watch">Back to The Watch</Link>
        </div>
      )}

      {status === 'ready' && advisory && (
        <>
          <PageHeader
            kicker={`Advisory / Added ${formatDate(advisory.dateAdded)}`}
            title={advisory.cveId}
            description={advisory.vulnerabilityName || 'Vulnerability name not provided in the source.'}
          />

          <dl className="watch-detail__facts">
            <div>
              <dt className="label">Vendor</dt>
              <dd>{advisory.vendor || 'Not stated in the source'}</dd>
            </div>
            <div>
              <dt className="label">Product</dt>
              <dd>{advisory.product || 'Not stated in the source'}</dd>
            </div>
            <div>
              <dt className="label">CVSS score</dt>
              <dd>
                {advisory.cvss
                  ? `${advisory.cvss.baseScore} (${advisory.cvss.baseSeverity})`
                  : 'Not available yet'}
              </dd>
            </div>
            <div>
              <dt className="label">Severity</dt>
              <dd>{severityOf(advisory)}</dd>
            </div>
            <div>
              <dt className="label">Exploitation status</dt>
              <dd>{exploitationLabel(advisory)}</dd>
            </div>
            <div>
              <dt className="label">Known ransomware use</dt>
              <dd>{advisory.knownRansomwareCampaignUse ? 'Yes' : 'No'}</dd>
            </div>
            <div>
              <dt className="label">Fix due</dt>
              <dd>{formatDate(advisory.dueDate) || 'Not stated in the source'}</dd>
            </div>
            <div>
              <dt className="label">CVSS vector</dt>
              <dd className="mono">{advisory.cvss?.vectorString || 'Not available'}</dd>
            </div>
          </dl>

          <section className="watch-detail__section">
            <h2 className="label col-label">What it is</h2>
            <p>{advisory.description || 'No description provided in the source advisory.'}</p>
          </section>

          <section className="watch-detail__section">
            <h2 className="label col-label">Affected versions</h2>
            {advisory.affectedVersions ? (
              <ul className="watch-detail__versions">
                {advisory.affectedVersions.map((v) => <li key={v} className="mono">{v}</li>)}
              </ul>
            ) : (
              <p>
                Affected versions are not listed in this record. The vendor advisory states the product
                as {advisory.product || 'not stated'}; check the official source below for the exact
                versions in scope.
              </p>
            )}
            {advisory.cwes?.length > 0 && (
              <p className="watch-detail__cwe">Weakness: {advisory.cwes.join(', ')}</p>
            )}
          </section>

          <section className="watch-detail__section">
            <h2 className="label col-label">Fix / required action</h2>
            <p>{advisory.requiredAction || 'No required action stated in the source advisory.'}</p>
          </section>

          <section className="watch-detail__section">
            <h2 className="label col-label">Deployment risk</h2>
            {advisory.deploymentRisks?.length > 0 ? (
              advisory.deploymentRisks.map((r) => <p key={r}>{r}</p>)
            ) : (
              <p>
                Deployment risk not stated in the source advisory. Before applying the fix, confirm the
                affected product and version in your environment, test the update where you can, and watch
                for the vendor guidance linked below. Nothing here guesses at what the update might break.
              </p>
            )}
          </section>

          <section className="watch-detail__section">
            <h2 className="label col-label">Official sources</h2>
            <ul className="watch-detail__sources">
              {advisory.vendorSourceUrl && (
                <li><a href={advisory.vendorSourceUrl} target="_blank" rel="noreferrer">Vendor advisory</a></li>
              )}
              <li><a href={advisory.nvdUrl} target="_blank" rel="noreferrer">NVD entry for {advisory.cveId}</a></li>
              {advisory.cisaCatalogUrl && (
                <li><a href={advisory.cisaCatalogUrl} target="_blank" rel="noreferrer">CISA Known Exploited Vulnerabilities catalog</a></li>
              )}
              {advisory.sourceUrls.filter((u) => u !== advisory.vendorSourceUrl).map((u) => (
                <li key={u}><a href={u} target="_blank" rel="noreferrer">{u}</a></li>
              ))}
            </ul>
          </section>

          <p className="watch-detail__meta meta">
            First seen in this feed {formatDate(advisory.firstSeen)} / Last updated {formatDate(advisory.lastUpdated)} /
            Revision {advisory.revision} / Feed generated {formatDateTime(feed.generatedAt)}
          </p>
          <p><Link className="btn btn--ghost" to="/watch">Back to The Watch</Link></p>
        </>
      )}

      <div className="watch-detail__newsletter"><Newsletter compact /></div>
    </div>
  )
}
