import { useParams, Navigate } from 'react-router-dom'
import { getSection } from '../data/sections.js'
import { SECTION_PAGE_SIZE, sectionPageCount, sectionPagePath } from '../data/pagination.js'
import { Link } from '../components/SlashLink.jsx'
import { articlesInSection, PRODUCTS } from '../data/articles.js'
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

        {slug === 'guides' ? (
        <aside className="section-page__aside" aria-label={`${section.name} extras`}>
          <section>
            <h2 className="label col-label">Downloads</h2>
            <p className="placeholder-flag">Sample templates: free to download. Full guides available to buy.</p>
            <ul className="products">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <span className="meta">{p.format}</span>
                  <h3 className="serif-head">{p.title}</h3>
                  <span className="meta products__status">{p.status} / {p.price}</span>
                  {p.buyUrl ? (
                    <a className="btn btn--ghost" href={p.buyUrl} target="_blank" rel="noreferrer">Buy — {p.price}</a>
                  ) : p.file ? (
                    <a className="btn btn--ghost" href={p.file} download>Download PDF</a>
                  ) : (
                    <button type="button" className="btn btn--ghost" disabled aria-disabled="true">Coming soon</button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
        ) : slug === 'awareness-training' ? <div className="section-page__aside" aria-hidden="true" /> : (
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
              <p className="aside-note">Editorial picks. We take no affiliate fees.</p>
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
