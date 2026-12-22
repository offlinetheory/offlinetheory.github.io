import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { getSection } from '../data/sections.js'
import { SECTION_PAGE_SIZE, sectionPageCount, sectionPagePath } from '../data/pagination.js'
import { articlesInSection, formatDate } from '../data/articles.js'
import { THUMBS } from '../data/images.js'
import { NAV } from '../data/nav.js'
import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ArticleRow from '../components/ArticleRow.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import NotFound from './NotFound.jsx'
import { collectionJsonLd, pageTitle } from '../data/seo.js'
import './SectionPage.css'

const TOOLKIT = [
  { name: 'KeePassXC', use: 'Password manager', license: 'GPL-3.0', verdict: 'Recommended' },
  { name: 'age', use: 'File encryption', license: 'BSD-3', verdict: 'Recommended' },
  { name: 'Wireshark', use: 'Network analysis', license: 'GPL-2.0', verdict: 'Recommended' },
  { name: 'restic', use: 'Encrypted backups', license: 'BSD-2', verdict: 'Recommended' },
  { name: 'Nmap', use: 'Network discovery', license: 'NPSL', verdict: 'For your own networks' },
]

const NEWS_INITIAL = 7
const NEWS_STEP = 8

/** News only: LCLA-style index. Huge NEWS with real count, cover left that
 * swaps on row hover/focus, hairline table, show more, centered signoff,
 * numbered index of the live nine-tab menu. Header/footer unchanged. */
function NewsLcla({ items, section, current }) {
  const [visible, setVisible] = useState(() =>
    Math.min(items.length, Math.max(NEWS_INITIAL, current * SECTION_PAGE_SIZE)))
  const [selected, setSelected] = useState(0)
  const story = items[selected]
  const expanded = visible >= items.length
  return (
    <>
      <section className="news-top">
        <div className="news-micro" aria-hidden="true">
          <span>News</span><span>Independent cybersecurity journal</span>
          <span>Offline Theory</span><span>Flint, Michigan</span><span>Menu</span>
        </div>
        <h1>News<sup>{String(items.length).padStart(3, '0')}</sup></h1>
        <p className="news-lede">Breaches, attacks, outages, and what is actually confirmed.</p>
      </section>
      <div className="news-layout">
        <figure className="news-figure">
          <div className="news-frame">
            {items.map((a, i) => {
              const t = a.thumb && THUMBS[a.thumb]
              return t ? (
                <img key={a.slug} src={t.src} srcSet={t.srcSet} sizes="(max-width: 980px) 100vw, 50vw"
                  alt={t.alt || ''} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
                  className={i === selected ? 'on' : ''} />
              ) : (
                <span key={a.slug} className={`news-cover-fallback${i === selected ? ' on' : ''}`}>{a.title}</span>
              )
            })}
          </div>
          <figcaption>
            <span>{String(selected + 1).padStart(3, '0')} / {section.name}</span>
            <span>{formatDate(story.date)}</span>
          </figcaption>
          <p className="news-dek">{story.dek}</p>
        </figure>
        <div>
          <div className="news-table" role="table" aria-label="News stories">
            <div className="news-head" role="row">
              <span>No</span><span>Article</span><span className="h-section">Section</span>
              <span className="h-year">Year</span>
            </div>
            {items.slice(0, visible).map((a, i) => (
              <Link key={a.slug} to={`/article/${a.slug}`}
                className={`news-row${i === selected ? ' selected' : ''}`}
                onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)}>
                <span className="no">{String(i + 1).padStart(3, '0')}</span>
                <span className="title">{a.title}<small>{formatDate(a.date)}</small></span>
                <span className="section">{a.category || section.name}</span>
                <span className="year">{a.date.slice(0, 4)}</span>
              </Link>
            ))}
          </div>
          {items.length > NEWS_INITIAL && (
            <button className="news-more" type="button" aria-expanded={expanded}
              onClick={() => setVisible(expanded ? NEWS_INITIAL : Math.min(items.length, visible + NEWS_STEP))}>
              {expanded ? 'Show less news −' : 'Show more news +'}
            </button>
          )}
        </div>
      </div>
      <div className="news-signoff">
        <p>Offline Theory<br />Flint, Michigan<br />
          <a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a></p>
      </div>
      <nav className="news-index" aria-label="Numbered index">
        {NAV.map((n, i) => (
          <Link key={n.to} to={n.to} className={n.to === '/news' ? 'active' : undefined}
            aria-current={n.to === '/news' ? 'page' : undefined}>
            <b>{String(i + 1).padStart(2, '0')}</b>{n.label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export default function SectionPage({ slug }) {
  const section = getSection(slug)
  const items = articlesInSection(slug)
  // /<section>/page/<n>/: pageParam is undefined on the section's own address (page 1).
  const { page: pageParam } = useParams()
  const totalPages = sectionPageCount(items.length)
  const page = pageParam === undefined ? 1 : (/^[1-9]\d*$/.test(pageParam) ? Number(pageParam) : NaN)
  const redirectToFirst = page === 1 && pageParam !== undefined
  const missing = !redirectToFirst && !(page >= 1 && page <= totalPages)
  const current = missing || redirectToFirst ? 1 : page
  const start = (current - 1) * SECTION_PAGE_SIZE
  const pageItems = items.slice(start, start + SECTION_PAGE_SIZE)
  const baseTitle = section.seoTitle || section.title
  const headTitle = current > 1 ? `${baseTitle} — Page ${current}` : baseTitle
  const headDesc = section.seoDescription || section.description
  const pageUrl = `${siteOrigin()}${sectionPagePath(section.slug, current)}`
  useMeta({
    title: missing ? 'Page not found' : headTitle,
    description: missing ? 'This page is offline.' : headDesc,
    jsonLd: missing ? undefined : collectionJsonLd({ name: pageTitle(headTitle), description: headDesc, url: pageUrl }),
  })

  // /news/page/1/ is the same as /news/: send it to the section's own address.
  if (redirectToFirst) return <Navigate to={`/${slug}/`} replace />
  if (missing) return <NotFound />

  if (slug === 'news') {
    return (
      <div className="section-page section-page--news news-lcla">
        <NewsLcla items={items} section={section} current={current} />
        <div className="section-page__newsletter"><Newsletter compact /></div>
      </div>
    )
  }

  return (
    <div className={`section-page section-page--${slug}`}>
      <PageHeader kicker={`${section.kicker} / ${items.length} stories`} title={section.title} description={section.hideDescription ? undefined : section.description} />

      <div className="section-page__layout">
        <div className="section-page__list">
          {pageItems.map((a, i) => <ArticleRow key={a.slug} article={a} index={start + i + 1} headingLevel={2} />)}
          {totalPages > 1 && (
            <nav className="section-pager" aria-label={`${section.name} pages`}>
              {current > 1 ? (
                <Link className="section-pager__step" to={sectionPagePath(slug, current - 1)} rel="prev">&larr; Previous</Link>
              ) : (
                <span className="section-pager__step is-disabled" aria-disabled="true">&larr; Previous</span>
              )}
              <ol className="section-pager__pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    {n === current ? (
                      <span className="section-pager__num is-current" aria-current="page">{n}</span>
                    ) : (
                      <Link className="section-pager__num" to={sectionPagePath(slug, n)} aria-label={`Page ${n}`}>{n}</Link>
                    )}
                  </li>
                ))}
              </ol>
              <span className="section-pager__count">Page {current} of {totalPages}</span>
              {current < totalPages ? (
                <Link className="section-pager__step" to={sectionPagePath(slug, current + 1)} rel="next">Next &rarr;</Link>
              ) : (
                <span className="section-pager__step is-disabled" aria-disabled="true">Next &rarr;</span>
              )}
            </nav>
          )}
        </div>

        {/* Guides has no sidebar module; the empty column keeps the list width the same as the other sections. */}
        {slug === 'guides' ? <div className="section-page__aside" aria-hidden="true" /> : slug === 'awareness-training' ? <div className="section-page__aside" aria-hidden="true" /> : (
        <aside className="section-page__aside" aria-label={`${section.name} extras`}>
          {slug === 'tools' && (
            <section>
              <h2 className="label col-label">The working toolkit</h2>
              <table className="toolkit">
                <thead><tr><th scope="col">Tool</th><th scope="col">Use</th><th scope="col">License</th></tr></thead>
                <tbody>
                  {TOOLKIT.map((t) => (
                    <tr key={t.name}><th scope="row">{t.name}</th><td>{t.use}</td><td className="mono">{t.license}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="aside-note">Editorial picks. Some links on the site are affiliate links; see our <Link to="/disclosure">disclosure</Link>.</p>
            </section>
          )}
          {(slug === 'news' || slug === 'analysis') && (
            <section>
              <h2 className="label col-label">Editor&rsquo;s note</h2>
              <p className="aside-quote">
                {slug === 'news'
                  ? '\u201cWe report what changed, who it affects, and what to do. Nothing more.\u201d'
                  : '\u201cSlow reading for fast systems. Every essay starts from a question, not a headline.\u201d'}
              </p>
            </section>
          )}
        </aside>
        )}
      </div>

      <div className="section-page__newsletter"><Newsletter compact /></div>
    </div>
  )
}
