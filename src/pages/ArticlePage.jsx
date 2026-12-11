import { Fragment, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from '../components/SlashLink.jsx'
import { getArticle, formatDate, relatedArticles } from '../data/articles.js'
import { isMichiganStory } from '../data/michigan.js'
import { getSection } from '../data/sections.js'
import { THUMBS } from '../data/images.js'
import { getSeoCover } from '../data/covers.js'
import { articleJsonLd, articleSeoDescription, articleSeoTitle, largestSrc } from '../data/seo.js'
import ArticleRow from '../components/ArticleRow.jsx'
import Timeline from '../components/Timeline.jsx'
import IncidentCard from '../components/IncidentCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import WatchQuiz, { useWatchProgress } from '../components/WatchQuiz.jsx'
import NotFound from './NotFound.jsx'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import './ArticlePage.css'

function inlineText(text) {
  if (typeof text === 'string' || text == null) return text
  return text.map((part, i) => {
    if (typeof part === 'string') return <Fragment key={i}>{part}</Fragment>
    // Internal links (to other articles on this site) stay in the same tab.
    if (part.href.startsWith('/')) return <Link key={i} to={part.href}>{part.text}</Link>
    return (
      <a
        key={i}
        href={part.href}
        target="_blank"
        rel={part.sponsored ? 'sponsored noopener' : 'noopener noreferrer'}
        {...(part.sponsored ? { 'data-affiliate': part.affiliate || 'TODO-AFFILIATE' } : {})}
      >
        {part.text}
      </a>
    )
  })
}

// Files in public/ resolve against the deploy base path (e.g. / or /offline-theory/).
const mediaUrl = (path) => (/^https?:\/\//i.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`)

function Block({ block }) {
  switch (block.type) {
    case 'h2': return <h2>{block.text}</h2>
    case 'quote': return <blockquote><p>{block.text}</p></blockquote>
    case 'code': return <pre><code>{block.text}</code></pre>
    case 'list': return <ul>{block.items.map((item, i) => <li key={i}>{inlineText(item)}</li>)}</ul>
    case 'disclosure': return <aside className="article__disclosure">{block.text}</aside>
    // Static files under public/ (videos, captions): plain anchors, not router links.
    case 'downloads': return (
      <aside className="article__downloads" aria-label={block.label || 'Downloads'}>
        <h2 className="label">{block.label || 'Downloads'}</h2>
        <ul>{block.items.map((item, i) => <li key={i}><a href={mediaUrl(item.href)} download>{item.text}</a></li>)}</ul>
      </aside>
    )
    case 'table': return (
      <div className="article__table-wrap">
        <table className="article__table">
          {block.caption ? <caption>{block.caption}</caption> : null}
          <thead>
            <tr>{block.headers.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  j === 0
                    ? <th key={j} scope="row">{inlineText(cell)}</th>
                    : <td key={j}>{inlineText(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    default: return <p>{inlineText(block.text)}</p>
  }
}

export default function ArticlePage() {
  const { slug } = useParams()
  const a = getArticle(slug)
  const videoRef = useRef(null)
  const watch = useWatchProgress(videoRef, slug)
  const cover = a?.thumb && getSeoCover(a.thumb)
  const thumb = a?.thumb && THUMBS[a.thumb]
  const shareImage = cover && thumb
    ? largestSrc(thumb.srcSet, thumb.src)
    : null
  const pageUrl = a
    ? `${siteOrigin()}/article/${a.slug}/`
    : null
  const imageAbs = shareImage
    ? (shareImage.startsWith('http') ? shareImage : siteOrigin() + shareImage)
    : null
  useMeta(a ? {
    title: articleSeoTitle(a),
    description: articleSeoDescription(a),
    type: 'article',
    image: shareImage || undefined,
    imageAlt: cover?.alt,
    imageWidth: cover?.width,
    imageHeight: cover?.height,
    imageType: cover?.type,
    publishedTime: a.date,
    author: a.author,
    noindex: a.noindex || a.placeholder !== false,
    jsonLd: articleJsonLd({
      title: a.title,
      description: articleSeoDescription(a),
      url: pageUrl,
      image: imageAbs,
      date: a.date,
      author: a.author,
      section: a.section,
      category: a.category,
      faq: a.faq,
    }),
  } : { title: 'Not found' })
  if (!a) return <NotFound />

  const section = getSection(a.section)
  const related = relatedArticles(a)
  // Quick answer opens the body, after an affiliate disclosure if the article starts with one.
  const answerAt = a.body[0]?.type === 'disclosure' ? 1 : 0
  // Optional timeline sits just before the first section heading (or after the intro).
  const firstH2 = a.body.findIndex((b) => b.type === 'h2')
  // Optional incident card and timeline share one slot: just before the first section heading.
  const factsAt = firstH2 === -1 ? Math.min(1, a.body.length - 1) : firstH2

  return (
    <article className={`article ${thumb ? (thumb.wide ? 'article--hero' : 'article--inset') : 'article--plain'}`}>
      <div className="article__spread">
        <header className="article__head">
          <nav className="article__crumbs label" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to={`/${section.slug}`}>{section.name}</Link>
            {a.volume && <> <span aria-hidden="true">/</span> <span>{a.volume}</span></>}
          </nav>
          <p className="meta article__cat">{a.category || section.name} / {a.readTime} min read</p>
          <h1 className="article__title">{a.title}</h1>
          <p className="article__dek">{a.dek}</p>
          <div className="article__byline">
            <span className="meta">By {a.author}</span>
            <time className="meta" dateTime={a.date}>{formatDate(a.date)}</time>
          </div>
        </header>

        {thumb && (
          <figure className="article__figure">
            <div className="article__frame" style={thumb.wide && thumb.width ? { aspectRatio: `${thumb.width} / ${thumb.height}` } : undefined}>
              {a.video ? (
                <video
                  ref={videoRef}
                  key={a.slug}
                  className="article__video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={thumb.poster || largestSrc(thumb.srcSet, thumb.src)}
                  width={thumb.width}
                  height={thumb.height}
                  aria-label={a.video.label || a.title}
                >
                  <source src={mediaUrl(a.video.src)} type="video/mp4" />
                  {a.video.captions && <track kind="captions" src={mediaUrl(a.video.captions)} srcLang="en" label="English" default />}
                  <a href={mediaUrl(a.video.src)}>Download the video</a>
                </video>
              ) : (
              <img
                src={thumb.src}
                srcSet={thumb.srcSet}
                sizes={thumb.wide ? '(max-width: 900px) 100vw, 64vw' : '(max-width: 900px) 100vw, 480px'}
                width={thumb.width || 480}
                height={thumb.height || 480}
                alt={thumb.alt}
                fetchPriority="high"
              />
              )}
            </div>
            <figcaption className="meta">{a.caption || `${a.volume} / The Digital Security Journal`}</figcaption>
          </figure>
        )}
      </div>

      <div className="article__body">
        {a.body.map((b, i) => (
          <Fragment key={i}>
            {i === answerAt && a.quickAnswer && (
              <aside className="article__answer" aria-labelledby="quick-answer-h">
                <h2 id="quick-answer-h" className="label">Quick answer</h2>
                <p>{a.quickAnswer}</p>
              </aside>
            )}
            {i === factsAt && a.incident && <IncidentCard incident={a.incident} />}
            {i === factsAt && a.timeline?.length > 0 && <Timeline steps={a.timeline} label={a.timelineLabel || 'Timeline'} />}
            <Block block={b} />
          </Fragment>
        ))}
        {a.faq?.length > 0 && (
          <section className="article__faq" aria-labelledby="faq-h">
            <h2 id="faq-h">Questions readers ask</h2>
            {a.faq.map((f) => (
              <div key={f.q} className="article__faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}
        {a.quiz && a.video && <WatchQuiz key={a.slug} quiz={a.quiz} unlocked={watch.complete} percent={watch.percent} />}
        {a.placeholder !== false && (
          <p className="article__fiction meta">Editorial placeholder: this article is sample copy for the Offline Theory site build.</p>
        )}
        <ul className="article__tags" aria-label="Tags">
          {a.tags.map((t) => <li key={t}><Link to={`/search?q=${encodeURIComponent(t)}`} className="meta">{t}</Link></li>)}
        </ul>
        {isMichiganStory(a.slug) && (
          <p className="article__hub meta"><Link to="/michigan">More Michigan coverage</Link></p>
        )}
      </div>

      <section className="article__related" aria-labelledby="related-h">
        <h2 id="related-h" className="label col-label">Continue reading</h2>
        {related.map((r) => <ArticleRow key={r.slug} article={r} />)}
      </section>
      <div className="article__newsletter"><Newsletter compact /></div>
    </article>
  )
}
