import { useState } from 'react'
import { Link } from '../components/SlashLink.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta } from '../hooks/useMeta.js'
import './ServicesPage.css'

const SERVICES = [
  ['REMEDY', 'In development', 'Website and vulnerability assessments with evidence, remediation guidance, and re-scan verification.', 'Basic $599 · Standard $1,199 · Premium $2,499 · Re-scan $299 · Quarterly $399/month'],
  ['BLACKOUT', 'Prototype', 'Breach and attack simulation scenarios for validating exposure before someone else runs them.', ''],
  ['AFTERHOURS', 'Prototype', 'Endpoint protection for small teams. Threats do not clock out.', ''],
  ['PRECINCT', 'In development', 'PATROL endpoint management and DISPATCH IT service management, independent platforms with an optional bundle.', ''],
  ['CryptKey', 'In development', 'Authentication-first account security.', ''],
  ['Trace', 'Prototype', 'Public safety reporting prototype in fixture mode.', ''],
  ['xJ9', 'In development', 'Authorized asset scanning and operator tooling.', ''],
]

export default function ServicesPage() {
  const [open, setOpen] = useState(0)
  useMeta({ title: 'Services', description: 'Offline Theory services and products: REMEDY assessments, BLACKOUT, AFTERHOURS, PRECINCT, CryptKey, Trace, and xJ9.' })
  return (
    <section className="services-roman" aria-label="Services">
      <div className="services-main">
        <h1>Services</h1>
        <div className="services-right">
          <p>Practical security work and independent tools from Offline Theory, written and built to be used, not filed away.</p>
          <a className="services-quote" href="mailto:hello@offlinetheory.org?subject=Request%20assessment">Request assessment</a>
          <div className="services-accordion">
            {SERVICES.map(([name, status, desc, price], i) => (
              <div key={name} className="services-item">
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{name}</span><span className="services-row-status">{status}</span><span aria-hidden="true">{open === i ? '↑' : '↓'}</span>
                </button>
                {open === i && (
                  <div className="services-panel">
                    <p className="services-status">{status}</p>
                    <p>{desc}</p>
                    {price && <p className="services-price">{price}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <footer className="services-footer">
        <nav aria-label="Sitemap">
          <h2>Sitemap</h2>
          <Link to="/news">News</Link><Link to="/analysis">Analysis</Link><Link to="/tools">Tools</Link>
          <Link to="/threat-map">Threat Map</Link><Link to="/watch">The Watch</Link><Link to="/learn">Learn</Link>
          <Link to="/about">About</Link>
        </nav>
        <div>
          <h2>Social</h2>
          <a href="https://www.linkedin.com/company/offlinetheory/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div className="services-newsletter"><Newsletter compact /></div>
        <div>
          <h2>Have a project in mind?</h2>
          <a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a>
          <p>© 2026 Offline Theory. Flint, Michigan.</p>
        </div>
      </footer>
    </section>
  )
}
