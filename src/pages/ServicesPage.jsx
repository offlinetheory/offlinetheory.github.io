import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useMeta } from '../hooks/useMeta.js'
import './ServicesPage.css'

const SERVICES = [
  {
    title: 'Vulnerability & risk assessments',
    intro:
      'A clear-eyed look at where your organisation actually stands: what is exposed, what matters most, and what to fix first — written so a non-specialist can act on it.',
    items: [
      'A prioritised list of findings, ranked by risk',
      'Risk ratings explained in plain language',
      'Remediation steps for each finding',
      'A written report you can hand to leadership or an auditor',
    ],
  },
  {
    title: 'Compliance & policy writing',
    intro:
      'Policies and controls mapped to the framework you are working toward — SOC 2, HIPAA, or NIST — written for the organisation you actually run, not a template.',
    items: [
      'Policies drafted to your chosen framework',
      'Access control, acceptable use, and incident response',
      'Evidence-ready wording for audits',
      'Review and revision of policies you already have',
    ],
  },
  {
    title: 'Security documentation & SOPs',
    intro:
      'Procedures your team can follow without a translator: patch management, onboarding and offboarding, and the day-to-day routines that keep the basics covered.',
    items: [
      'Step-by-step procedures, written to how you work',
      'Patch management and change routines',
      'Documentation that stays readable after handover',
      'Templates you can reuse and adapt',
    ],
  },
]

const PROCESS = [
  ['Inquiry', 'Write to the address below with a sentence or two about what you need.'],
  ['Scoping call', 'A short call to agree on the scope, the timeline, and what a good result looks like.'],
  ['Written proposal', 'A proposal in writing: scope, deliverables, and price — before any work starts.'],
  ['Work', 'The work itself, with the agreed deliverables and a chance to ask questions as it goes.'],
]

export default function ServicesPage() {
  useMeta({ title: 'Services', description: 'Consulting services from the editor of Offline Theory: vulnerability and risk assessments, compliance and policy writing, and security documentation.' })
  return (
    <div className="services">
      <PageHeader
        kicker="Services"
        title="Services"
        description="Consulting work from the editor of Offline Theory, offered alongside the journal — not instead of it. The blog stays a blog; this is the work behind it."
      />
      <div className="services__grid">
        <section className="services__about" aria-labelledby="about-h">
          <h2 id="about-h" className="label col-label">About the work</h2>
          <p className="services__lead">
            Practical security help for small teams, in plain language.
          </p>
          <p>
            Offline Theory is written by Jamiah McQuiller, a CompTIA Security+ (SY0-701, September 2026) certified
            IT End User Computing Technician at Genesee County, where she manages endpoint, vulnerability, and patch
            management across about 1,392 endpoints — work that reduced identified vulnerabilities from 1,050 to 105.
            She is completing an M.S. in Cybersecurity at the University of Michigan–Flint and is based in Flint, Michigan.
          </p>
          <p>
            The services below are the same kind of work, done for organisations that do not have a security team of
            their own. Everything is written to be read and used, not filed away.
          </p>
        </section>
        <section aria-labelledby="process-h">
          <h2 id="process-h" className="label col-label">How it works</h2>
          <dl className="services__steps">
            {PROCESS.map(([t, d], i) => (
              <div key={t}>
                <dt><span className="meta">{String(i + 1).padStart(2, '0')}</span> <span className="serif-head">{t}</span></dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="details-h">
          <h2 id="details-h" className="label col-label">Details</h2>
          <dl className="services__details">
            <div>
              <dt className="meta">Pricing</dt>
              <dd className="serif-head">Pricing on request</dd>
            </div>
            <div>
              <dt className="meta">Availability</dt>
              <dd className="serif-head">Inquiries welcome</dd>
            </div>
          </dl>
          <h2 className="label col-label services__contact-h">Sample work</h2>
          <p className="services__contact">
            Free sample documents — a vulnerability remediation report, a HIPAA access control policy, a patch
            management SOP, and a SOC 2 evidence tracker — are available on the{' '}
            <Link to="/guides">Guides page</Link>.
          </p>
          <h2 className="label col-label services__contact-h">Contact</h2>
          <p className="services__contact">
            <a href="mailto:offlinetheoryjournal@gmail.com">offlinetheoryjournal@gmail.com</a>
          </p>
          <p className="services__contact">
            <a href="https://www.linkedin.com/in/jamiahmcquiller" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </section>
      </div>
      <section className="services__list" aria-labelledby="offerings-h">
        <h2 id="offerings-h" className="label col-label">What is offered</h2>
        <div className="services__cards">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="services__card">
              <p className="meta">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="serif-head">{s.title}</h3>
              <p>{s.intro}</p>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
