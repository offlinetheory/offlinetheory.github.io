import { useEffect, useState } from 'react'
import { articlesInSection, formatDate } from '../data/articles.js'
import { THUMBS } from '../data/images.js'
import { Link } from '../components/SlashLink.jsx'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { collectionJsonLd, pageTitle } from '../data/seo.js'
import './LearnPage.css'

export default function LearnPage({ legacy }) {
  const guides = articlesInSection('guides')
  const episodes = articlesInSection('awareness-training')
  const [active, setActive] = useState(0)
  const guide = guides[active]
  const thumb = guide.thumb && THUMBS[guide.thumb]
  useMeta({
    title: 'Cybersecurity Guides and Training',
    description: 'Cybersecurity guides and Security Briefs training videos: phishing, social engineering, ransomware, and practical habits that stop them.',
    jsonLd: collectionJsonLd({ name: pageTitle('Cybersecurity Guides and Training'), description: 'Guides and Security Briefs training videos from Offline Theory.', url: `${siteOrigin()}/learn/` }),
  })
  useEffect(() => {
    if (legacy === 'awareness-training') document.getElementById('training')?.scrollIntoView()
  }, [legacy])
  return (
    <section className="learn-page" aria-label="Learn">
      <div className="learn-guides">
        <div className="learn-guides__left">
          <p className="learn-intro">Plain language for the attacks that target people, and the habits that stop them. Every guide is written to be used, not just read.</p>
          <p className="learn-counter">({String(active + 1).padStart(2, '0')} / {String(guides.length).padStart(2, '0')})</p>
          <h1>Learn.</h1>
          <ol>
            {guides.map((a, i) => (
              <li key={a.slug}>
                <Link to={`/article/${a.slug}`} className={i === active ? 'is-active' : ''}
                  onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  onClick={(e) => { if (window.matchMedia('(hover: none)').matches && i !== active) { e.preventDefault(); setActive(i) } }}>
                  <span>/{String(i + 1).padStart(2, '0')}</span><strong>{a.title}</strong>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <figure className="learn-guides__cover">
          {thumb && <Link to={`/article/${guide.slug}`}><img src={thumb.src} srcSet={thumb.srcSet} sizes="(max-width:760px) 100vw, 42vw" alt={thumb.alt || ''} /></Link>}
          <figcaption>
            <span>/{String(active + 1).padStart(2, '0')}</span>
            <Link to={`/article/${guide.slug}`}>{guide.title}</Link>
            <time dateTime={guide.date}>{formatDate(guide.date)}</time>
            <button type="button" aria-label="Previous guide" onClick={() => setActive((active + guides.length - 1) % guides.length)}>←</button>
            <button type="button" aria-label="Next guide" onClick={() => setActive((active + 1) % guides.length)}>→</button>
            <Link className="learn-open" to={`/article/${guide.slug}`}>Open</Link>
          </figcaption>
        </figure>
      </div>
      <div className="learn-training" id="training">
        <h2>Training <span>Security Briefs</span></h2>
        <ol>
          {episodes.map((a, i) => {
            const t = a.thumb && THUMBS[a.thumb]
            return (
              <li key={a.slug}>
                <Link to={`/article/${a.slug}`}>
                  <span className="learn-ep-no">/{String(episodes.length - i).padStart(2, '0')}</span>
                  {t && <img src={t.src} srcSet={t.srcSet} sizes="(max-width:760px) 80vw, 24vw" alt={t.alt || ''} loading="lazy" />}
                  <strong>{a.title}</strong>
                  <small>Security Briefs · {formatDate(a.date)}</small>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
