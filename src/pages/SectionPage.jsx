import { useMemo, useRef, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { getSection } from '../data/sections.js'
import { SECTION_PAGE_SIZE, sectionPageCount, sectionPagePath } from '../data/pagination.js'
import { articlesInSection, formatDate } from '../data/articles.js'
import { THUMBS } from '../data/images.js'
import { Link } from '../components/SlashLink.jsx'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import NotFound from './NotFound.jsx'
import { collectionJsonLd, pageTitle } from '../data/seo.js'
import './SectionPage.css'

const subject = (a) => {
  const stop = new Set(['confirms','says','finds','used','shuts','failed','the','a','an','more','than'])
  const words = a.title.replace(/[:’']/g, '').split(/\s+/)
  const picked = []
  for (const w of words) {
    if (stop.has(w.toLowerCase())) break
    picked.push(w)
    if (picked.length === 2) break
  }
  return (picked.join(' ') || words[0]).replace(/[,;:]+$/, '').toUpperCase()
}
const coarseTap = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
const cover = (a, cls, sizes) => {
  const t = a.thumb && THUMBS[a.thumb]
  return t ? <img className={cls} src={t.src} srcSet={t.srcSet} sizes={sizes} alt={t.alt || ''} loading="lazy" decoding="async" /> : null
}

function NewsPage({ items }) {
  const [active, setActive] = useState(0)
  const shown = items.slice(0, 10)
  const story = shown[active]; const next = shown[(active + 1) % shown.length]
  return (
    <section className="news-stack" aria-label="News">
      <h1 className="sr-only">News</h1>
      <div className="news-stack__cover news-stack__cover--left">{cover(story, '', '30vw')}</div>
      <div className="news-stack__cover news-stack__cover--right">{cover(next, '', '30vw')}</div>
      <ol>
        {shown.map((a, i) => (
          <li key={a.slug} className={i === 5 ? 'is-band' : ''} style={{ '--shift': `${[0,4,1,6,2,0,5,1,4,2][i]}vw` }}>
            <Link to={`/article/${a.slug}`} className={i === active ? 'is-active' : ''}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              onClick={(e) => { if (coarseTap() && i !== active) { e.preventDefault(); setActive(i) } }}>
              <small>{String(i + 1).padStart(2, '0')} / {formatDate(a.date)}</small>
              <span>{subject(a)}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="news-stack__caption"><strong>{story.title}</strong><span>{story.dek}</span><Link className="mobile-open" to={`/article/${story.slug}`}>Open →</Link></p>
    </section>
  )
}

function AnalysisPage({ items }) {
  const [offset, setOffset] = useState(0)
  const [hover, setHover] = useState(null)
  const lastY = useRef(null)
  const rows = useMemo(() => Array.from({ length: 15 }, (_, i) => items[i % items.length]), [items])
  const center = ((Math.round(offset) % items.length) + items.length) % items.length
  const activeIndex = hover ?? center
  const onMove = (e) => {
    if (lastY.current !== null) setOffset((v) => v + (e.clientY - lastY.current) / 60)
    lastY.current = e.clientY
  }
  return (
    <section className="analysis-wheel" aria-label="Analysis"
      onMouseMove={onMove} onMouseLeave={() => { setHover(null); lastY.current = null }}>
      <h1 className="sr-only">Analysis</h1>
      {cover(items[activeIndex], `analysis-wheel__picture${hover !== null ? ' is-visible' : ''}`, '40vw')}
      <Link className="analysis-wheel__open mobile-open" to={`/article/${items[activeIndex].slug}`}>Open {subject(items[activeIndex])} →</Link>
      <ol>
        {rows.map((a, i) => {
          const rel = i - 7 - (offset - Math.round(offset))
          const articleIndex = ((Math.round(offset) + i - 7) % items.length + items.length) % items.length
          const article = items[articleIndex]
          return (
            <li key={i} style={{ transform: `translateX(${Math.abs(rel) * 1.1}vw) rotate(${rel * 3.4}deg)`, opacity: Math.max(.85, 1 - Math.abs(rel) * .02) }}>
              <Link to={`/article/${article.slug}`} className={articleIndex === activeIndex && Math.abs(rel) < 1.6 ? 'is-active' : ''}
                onMouseEnter={() => setHover(articleIndex)} onFocus={() => setHover(articleIndex)}
                onClick={(e) => { if (coarseTap() && articleIndex !== activeIndex) { e.preventDefault(); setHover(articleIndex) } }}>
                {subject(article)}<sup>{String(articleIndex + 1).padStart(2, '0')}</sup>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function ToolsPage({ items }) {
  const all = items.filter((a) => !/passport/i.test(`${a.slug} ${a.title}`))
  const [active, setActive] = useState(0)
  return (
    <section className="tools-schedule" aria-label="Tools">
      <h1 className="sr-only">Tools</h1>
      <figure className="tools-schedule__cover">{cover(all[active], '', '34vw')}<figcaption><span>{all[active].title}</span><Link className="mobile-open" to={`/article/${all[active].slug}`}>Open →</Link></figcaption></figure>
      <ol>
        {all.map((a, i) => (
          <li key={a.slug}>
            <Link to={`/article/${a.slug}`} className={i === active ? 'is-active' : ''}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              onClick={(e) => { if (coarseTap() && i !== active) { e.preventDefault(); setActive(i) } }}>
              <span>{String(i + 1).padStart(2, '0')}<small>{formatDate(a.date)}</small></span>
              <strong>{subject(a)}</strong>
              <em>{a.title}</em>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function SectionPage({ slug }) {
  const section = getSection(slug)
  const items = articlesInSection(slug)
  const { page: pageParam } = useParams()
  const totalPages = sectionPageCount(items.length)
  const page = pageParam === undefined ? 1 : (/^[1-9]\d*$/.test(pageParam) ? Number(pageParam) : NaN)
  const redirectToFirst = page === 1 && pageParam !== undefined
  const missing = !redirectToFirst && !(page >= 1 && page <= totalPages)
  const current = missing || redirectToFirst ? 1 : page
  const headTitle = current > 1 ? `${section.seoTitle || section.title} — Page ${current}` : (section.seoTitle || section.title)
  const headDesc = section.seoDescription || section.description
  const pageUrl = `${siteOrigin()}${sectionPagePath(section.slug, current)}`
  useMeta({
    title: missing ? 'Page not found' : headTitle,
    description: missing ? 'This page is offline.' : headDesc,
    jsonLd: missing ? undefined : collectionJsonLd({ name: pageTitle(headTitle), description: headDesc, url: pageUrl }),
  })
  if (redirectToFirst) return <Navigate to={`/${slug}/`} replace />
  if (missing) return <NotFound />
  if (slug === 'news') return <NewsPage items={items} />
  if (slug === 'analysis') return <AnalysisPage items={items} />
  if (slug === 'tools') return <ToolsPage items={items} />
  return <NotFound />
}
