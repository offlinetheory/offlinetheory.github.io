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
  const sectionItems = articlesInSection(a.section)
  const indexInSection = Math.max(0, sectionItems.findIndex((x) => x.slug === a.slug))
  const next = sectionItems[(indexInSection + 1) % sectionItems.length]
  const related = [...sectionItems, ...listedArticles()].filter((x, i, arr) => x.slug !== a.slug && arr.indexOf(x) === i).slice(0, 3)
  const firstH2 = a.body.findIndex((b) => b.type === 'h2')
  const factsAt = firstH2 === -1 ? Math.min(1, a.body.length - 1) : firstH2
  const words = a.title.split(/\s+/).filter(Boolean)
  const pullQuote = a.body.find((b) => b.type === 'quote')?.text
  const backTo = a.section === 'guides' || a.section === 'awareness-training' ? '/learn' : `/${section.slug}`
  const layout = a.section === 'news' ? 'news' : a.section === 'analysis' ? 'analysis' : a.section === 'tools' ? 'tools' : 'story'
  const media = thumb ? (
    a.video ? (
      <video ref={videoRef} key={a.slug} className="article-media" controls playsInline preload="metadata"
        poster={thumb.poster || largestSrc(thumb.srcSet, thumb.src)} width={thumb.width} height={thumb.height}
        aria-label={a.video.label || a.title}>
        <source src={mediaUrl(a.video.src)} type="video/mp4" />
        {a.video.captions && <track kind="captions" src={mediaUrl(a.video.captions)} srcLang="en" label="English" default />}
        <a href={mediaUrl(a.video.src)}>Download the video</a>
      </video>
    ) : (
      <img className="article-media" src={thumb.src} srcSet={thumb.srcSet}
        sizes="(max-width: 900px) 100vw, 720px" width={thumb.width || 960} height={thumb.height || 640}
        alt={thumb.alt} fetchPriority="high" />
    )
  ) : null
  const byline = (
    <p className="article-byline">By {a.author} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {section.name} · {a.readTime} min read</p>
  )
  const body = (
    <div className="article-body">
      {a.body.map((b, i) => (
        <Fragment key={i}>
          {i === factsAt && a.incident && <div className="article-span"><IncidentCard incident={a.incident} /></div>}
          {i === factsAt && a.timeline?.length > 0 && <div className="article-span"><Timeline steps={a.timeline} label={a.timelineLabel || 'Timeline'} /></div>}
          <Block block={b} />
        </Fragment>
      ))}
      {a.quiz && a.video && <div className="article-span"><WatchQuiz key={a.slug} quiz={a.quiz} unlocked={watch.complete} percent={watch.percent} /></div>}
      {a.placeholder !== false && <p className="article-fiction">Editorial placeholder: this article is sample copy for the Offline Theory site build.</p>}
      <ul className="article-tags" aria-label="Tags">
        {a.tags.map((t) => <li key={t}><Link to={`/search?q=${encodeURIComponent(t)}`}>{t}</Link></li>)}
      </ul>
    </div>
  )
  return (
    <article className={`article article--${layout}${a.slug === 'security-briefs-ep-008-the-link-you-cant-see' ? ' article--ep008' : ''}`}>
      <div className="article-bar">
        <Link to={backTo}>Back</Link>
        <span>{section.name} / {String(indexInSection + 1).padStart(2, '0')}</span>
      </div>
      {layout === 'news' && (
        <header className="article-news-open">
          <div className="article-vertical" aria-hidden="true">{words.slice(0, 6).map((w, i) => <span key={i}>{w}</span>)}</div>
          <div>
            <p className="article-kicker">In short</p>
            <h1>{a.title}</h1>{byline}<p className="article-dek">{a.dek}</p>
          </div>
          <figure>{media}{a.caption && <figcaption>{a.caption}</figcaption>}</figure>
        </header>
      )}
      {layout === 'analysis' && (
        <header className="article-analysis-open">
          <h1>{a.title}</h1>
          <div className="article-analysis-grid">
            <div>{pullQuote && <blockquote>{pullQuote}</blockquote>}{byline}<p className="article-dek">{a.dek}</p>
              <p className="article-number">{String(indexInSection + 1).padStart(2, '0')}</p></div>
            <figure>{media}{a.caption && <figcaption>{a.caption}</figcaption>}</figure>
          </div>
        </header>
      )}
      {layout === 'tools' && (
        <header className="article-tools-open">
          <div><p className="article-kicker">{String(indexInSection + 1).padStart(2, '0')} / Tools</p>
            <h1>{words.map((w, i) => <span key={i}>{w} </span>)}</h1>{byline}</div>
          <div><p className="article-date">{formatDate(a.date)}</p><p className="article-dek">{a.dek}</p></div>
          <figure>{media}{a.caption && <figcaption>{a.caption}</figcaption>}</figure>
        </header>
      )}
      {layout === 'story' && (
        <header className={`article-story-open${['multi-factor-authentication-guide-2026', 'home-router-security-guide-2027', 'security-briefs-ep-008-the-link-you-cant-see'].includes(a.slug) ? ' article-story-open--caption-clear' : ''}`}>
          <div className="article-story-text">{byline}<p className="article-dek">{a.dek}</p>
            {pullQuote && <blockquote>{pullQuote}</blockquote>}</div>
          <figure>{media}{a.caption && <figcaption>{a.caption}</figcaption>}</figure>
          <h1>{a.title}</h1>
        </header>
      )}
      {body}
      {next && next.slug !== a.slug && (
        <Link className="article-next" to={`/article/${next.slug}`}>
          <span>Next story</span><strong>{next.title}</strong><span aria-hidden="true">→</span>
        </Link>
      )}
      <section className="article-related" aria-labelledby="related-h">
        <h2 id="related-h">Continue reading</h2>
        {related.map((r) => <ArticleRow key={r.slug} article={r} />)}
      </section>
      <div className="article-newsletter"><Newsletter compact /></div>
    </article>
  )
}
