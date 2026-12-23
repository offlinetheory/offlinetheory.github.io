import { Link } from '../components/SlashLink.jsx'
import { articlesInSection } from '../data/articles.js'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { aboutJsonLd } from '../data/seo.js'
import './AboutPage.css'

export default function AboutPage() {
  const description = 'The mission, principles and editor of Offline Theory, an independent cybersecurity journal.'
  useMeta({
    exactTitle: 'About Offline Theory', description,
    image: 'https://jamiahmcquiller.github.io/images/Portfolio.jpeg',
    imageAlt: 'Jamiah McQuiller, founder and editor of Offline Theory',
    jsonLd: aboutJsonLd({ url: `${siteOrigin()}/about/`, description }),
  })
  const cols = [
    ['News', '/news', articlesInSection('news').length, 'Breaches, attacks, outages, and what is actually confirmed.'],
    ['Analysis', '/analysis', articlesInSection('analysis').length, 'Long-form reporting on the systems we build and trust.'],
    ['Tools', '/tools', articlesInSection('tools').filter((a) => !/passport/i.test(a.slug + a.title)).length, 'Security tools and reviews in plain language.'],
    ['Learn', '/learn', articlesInSection('guides').length + articlesInSection('awareness-training').length, 'Guides and Security Briefs training videos.'],
    ['Services', '/services', 7, 'Assessments and independent security tools.'],
  ]
  return (
    <section className="about-silo" aria-label="About Offline Theory">
      <div className="about-scatter" aria-hidden="true">
        <span>T</span><span>H</span><span>E</span><span>O</span><span>R</span><span>Y</span>
      </div>
      <p className="about-subscribe">Stay offline, in the know. <a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a></p>
      <h2 className="about-season">Offline Theory <span>Season 2026</span></h2>
      <div className="about-cols">
        {cols.map(([name, to, count, desc]) => (
          <article key={name}>
            <h3>{name}</h3><hr /><p>{desc}</p>
            <p className="about-count">{count} entries</p>
            <Link to={to} aria-label={`Open ${name}`}>→</Link>
          </article>
        ))}
      </div>
      <h1>About</h1>
      <div className="about-text">
        <div>
          <hr />
          <p><strong>Offline Theory is an independent cybersecurity journal.</strong></p>
          <p>Breaches, cyberattacks, and practical digital safety, reported plainly and without the panic: what happened, what is confirmed, and what to do.</p>
        </div>
        <div>
          <p className="about-manifesto">Security beyond the surface.</p>
          <p>Founded and edited by Jamiah McQuiller, a cybersecurity professional in Flint, Michigan. B.S. in Cybersecurity, CompTIA Security+, M.S. in Cybersecurity in progress at the University of Michigan–Flint.</p>
          <p><a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a><br />Flint, Michigan</p>
        </div>
      </div>
    </section>
  )
}
