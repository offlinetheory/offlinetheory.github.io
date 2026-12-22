import { Fragment, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from '../components/SlashLink.jsx'
import { getArticle, articlesInSection, formatDate, listedArticles } from '../data/articles.js'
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
    }),
  } : { title: 'Not found' })
  if (!a) return <NotFound />

  const section = getSection(a.section)
  const related = [...articlesInSection(a.section), ...listedArticles()].filter((x, i, arr) => x.slug !== a.slug && arr.indexOf(x) === i).slice(0, 3)
  // Optional timeline sits just before the first section heading (or after the intro).
  const firstH2 = a.body.findIndex((b) => b.type === 'h2')
  // Optional incident card and timeline share one slot: just before the first section heading.
  const factsAt = firstH2 === -1 ? Math.min(1, a.body.length - 1) : firstH2

  // Magazine spread headline: every title word becomes one giant vertical
  // column, split across the two pages of the spread. Type size adapts to
  // the longest word (column height) and the words per page (column width),
  // so a three-word headline and a 27-word headline both fill the spread.
  const words = a.title.split(/\s+/).filter(Boolean)
  const splitAt = Math.ceil(words.length / 2)
  const longest = Math.max(...words.map((w) => w.length), 1)
  const perPage = Math.max(splitAt, words.length - splitAt, 1)
  const hwSize = `min(${(62 / (longest * 0.58)).toFixed(2)}vh, ${(40.5 / (perPage * 0.78)).toFixed(2)}vw, 168px)`
  const hwPhone = `min(15.5vw, ${(92 / (longest * 0.58)).toFixed(2)}vw)`
  const pullQuote = a.body.find((b) => b.type === 'quote')?.text

  return (
    <article className="article article--spread">
      <div className="article__bar">
        <nav className="article__crumbs label" aria-label="Breadcrumb">
          <Link to="/">Offline Theory</Link> <span aria-hidden="true">/</span>{' '}
          <Link to={`/${section.slug}`}>{section.name}</Link>
          {a.volume && <> <span aria-hidden="true">/</span> <span>{a.volume}</span></>}
        </nav>
        <p className="meta article__cat">{a.category || section.name} / {a.readTime} min read</p>
      </div>

      <section className="spread spread--one" aria-label="Article opening">
        <p className="spread__kicker spread__kicker--left" aria-hidden="true">Offline Theory</p>
        <p className="spread__kicker spread__kicker--right" aria-hidden="true">{section.name}</p>
        <h1
          className="spread__headline"
          aria-label={a.title}
          style={{ '--hw-size': hwSize, '--hw-phone': hwPhone, '--hw-len': longest }}
        >
          <span className="spread__hcols" aria-hidden="true">
            {words.slice(0, splitAt).map((w, i) => <span className="spread__hw" key={i}>{w}</span>)}
          </span>
          <span className="spread__hcols" aria-hidden="true">
            {words.slice(splitAt).map((w, i) => <span className="spread__hw" key={i}>{w}</span>)}
          </span>
        </h1>

        <div className="spread__foot">
          <div className="spread__foot-left">
            <div className="spread__byline">
              <p className="spread__by">By{' '}<br />{a.author}</p>
              <p className="spread__by-meta">
                <time dateTime={a.date}>{formatDate(a.date)}</time><br />
                {section.name}{a.volume ? <> · {a.volume}</> : null}
              </p>
            </div>
            <div className="spread__dek"><p>{a.dek}</p></div>
          </div>
          <div className="spread__foot-right">
            {thumb && (
              <figure className="article__figure">
                <div className="article__frame">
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
                      sizes="(max-width: 900px) 100vw, 480px"
                      width={thumb.width || 480}
                      height={thumb.height || 480}
                      alt={thumb.alt}
                      fetchPriority="high"
                    />
                  )}
                </div>
                <figcaption className="meta">{a.caption || `${a.volume || section.name} / The Digital Security Journal`}</figcaption>
              </figure>
            )}
            {pullQuote && (
              <blockquote className="spread__pull">
                <p>{pullQuote}</p>
                <cite>{a.category || section.name} · Offline Theory</cite>
              </blockquote>
            )}
          </div>
        </div>
        <p className="spread__folio spread__folio--left" aria-hidden="true">{a.volume || section.name}</p>
        <p className="spread__folio spread__folio--right" aria-hidden="true">{a.readTime} min</p>
      </section>

      <section className="spread spread--body" aria-label="Article text">
        <p className="spread__kicker spread__kicker--left" aria-hidden="true">Offline Theory</p>
        <p className="spread__kicker spread__kicker--right" aria-hidden="true">{section.name}</p>
        <div className="article__body">
          {a.body.map((b, i) => (
            <Fragment key={i}>
              {i === factsAt && a.incident && <div className="spread__span"><IncidentCard incident={a.incident} /></div>}
              {i === factsAt && a.timeline?.length > 0 && <div className="spread__span"><Timeline steps={a.timeline} label={a.timelineLabel || 'Timeline'} /></div>}
              <Block block={b} />
            </Fragment>
          ))}
          {a.quiz && a.video && <div className="spread__span"><WatchQuiz key={a.slug} quiz={a.quiz} unlocked={watch.complete} percent={watch.percent} /></div>}
          {a.placeholder !== false && (
            <p className="article__fiction meta">Editorial placeholder: this article is sample copy for the Offline Theory site build.</p>
          )}
          <ul className="article__tags" aria-label="Tags">
            {a.tags.map((t) => <li key={t}><Link to={`/search?q=${encodeURIComponent(t)}`} className="meta">{t}</Link></li>)}
          </ul>
        </div>
        <p className="spread__folio spread__folio--left" aria-hidden="true">{section.name}</p>
        <p className="spread__folio spread__folio--right" aria-hidden="true">End</p>
      </section>

      <section className="article__related" aria-labelledby="related-h">
        <h2 id="related-h" className="label col-label">Continue reading</h2>
        {related.map((r) => <ArticleRow key={r.slug} article={r} />)}
      </section>
      <div className="article__newsletter"><Newsletter compact /></div>
    </article>
  )
}
