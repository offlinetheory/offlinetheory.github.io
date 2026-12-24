import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { ARTICLES, articlesInSection, listedArticles } from './src/data/articles.js'
import { SECTIONS } from './src/data/sections.js'
import { SECTION_PAGE_SIZE, sectionPageCount } from './src/data/pagination.js'
import { getSeoCover } from './src/data/covers.js'
import {
  DEFAULT_DESC,
  DEFAULT_SOCIAL,
  THREAT_MAP_SOCIAL,
  HOME_OG_DESC,
  HOME_OG_TITLE,
  articleJsonLd,
  articleSeoDescription,
  articleSeoTitle,
  aboutJsonLd,
  collectionJsonLd,
  jsonLdScript,
  pageTitle,
  watchAdvisoryDescription,
  watchAdvisoryJsonLd,
  watchAdvisoryTitle,
  websiteJsonLd,
} from './src/data/seo.js'
import { writeLiteFeed } from './scripts/watch-lite.mjs'
import {
  renderEmbeddedAdvisory,
  renderWatchAdvisoryNoscript,
  renderWatchIndexNoscript,
  selectWatchPages,
} from './scripts/watch-pages.mjs'

// BASE_PATH lets the same code run at the domain root (dev, Netlify, Vercel)
// or under a subpath such as GitHub Pages: BASE_PATH=/offline-theory/
const base = process.env.BASE_PATH || '/'
// Public origin + base, used for canonical/og:url tags and the sitemap.
const siteUrl = (process.env.VITE_SITE_URL || 'https://offlinetheory.org' + base).replace(/\/$/, '')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Escape for HTML body text: & and < are enough to prevent tag injection, > is escaped for safety. */
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escAttr = (s) => escHtml(s).replace(/"/g, '&quot;')

/**
 * Render an article's inline text (plain string, or an array of strings and
 * { href, text, sponsored } link parts) to static HTML, mirroring
 * ArticlePage.jsx's inlineText. Link hrefs are reproduced exactly.
 */
function renderInline(parts) {
  if (parts == null) return ''
  if (typeof parts === 'string') return escHtml(parts)
  return parts
    .map((part) => {
      if (typeof part === 'string') return escHtml(part)
      const rel = part.sponsored ? 'sponsored noopener' : 'noopener noreferrer'
      return `<a href="${escAttr(part.href)}" target="_blank" rel="${rel}">${escHtml(part.text)}</a>`
    })
    .join('')
}

/** Render one article body block to static HTML, mirroring ArticlePage.jsx's Block. */
function renderArticleBlock(block) {
  switch (block.type) {
    case 'h2':
      return `<h2>${renderInline(block.text)}</h2>`
    case 'quote':
      return `<blockquote><p>${renderInline(block.text)}</p></blockquote>`
    case 'code':
      return `<pre><code>${renderInline(block.text)}</code></pre>`
    case 'list':
      return `<ul>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`
    case 'disclosure':
      return `<aside>${renderInline(block.text)}</aside>`
    case 'downloads':
      return `<section><h2>${escHtml(block.label || 'Downloads')}</h2><ul>${block.items
        .map((item) => `<li><a href="${escAttr(item.href)}">${escHtml(item.text)}</a></li>`)
        .join('')}</ul></section>`
    case 'table': {
      const caption = block.caption ? `<caption>${escHtml(block.caption)}</caption>` : ''
      const head = `<thead><tr>${block.headers.map((h) => `<th scope="col">${escHtml(h)}</th>`).join('')}</tr></thead>`
      const rows = block.rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell, j) =>
                j === 0 ? `<th scope="row">${renderInline(cell)}</th>` : `<td>${renderInline(cell)}</td>`,
              )
              .join('')}</tr>`,
        )
        .join('')
      return `<table>${caption}${head}<tbody>${rows}</tbody></table>`
    }
    default:
      return `<p>${renderInline(block.text)}</p>`
  }
}

/**
 * Render an article's full text as a <noscript> block, so the text is present
 * in the served HTML and readable without JavaScript. The content is the same
 * article data React renders (title, dek, byline, incident, timeline, body,
 * tags); with JavaScript enabled the browser ignores the block and React
 * hydrates #root normally, so nothing is shown twice.
 */
function renderArticleNoscript(a) {
  const parts = []
  parts.push(`<h1>${escHtml(a.title)}</h1>`)
  if (a.dek) parts.push(`<p>${escHtml(a.dek)}</p>`)
  parts.push(`<p>By ${escHtml(a.author)} — ${escHtml(a.date)}</p>`)
  if (a.incident) {
    const inc = a.incident
    const facts = (inc.facts || [])
      .map((f) => `<li>${escHtml(f.label)}: ${escHtml(f.value)}</li>`)
      .join('')
    const services = (inc.services || []).length
      ? `<p>Services: ${inc.services.map(escHtml).join(', ')}</p>`
      : ''
    parts.push(
      `<section><h2>${escHtml(inc.eyebrow || 'The incident')}</h2><p>${escHtml(inc.title)} — ${escHtml(inc.subtitle || '')}</p><ul>${facts}</ul>${services}${inc.note ? `<p>${escHtml(inc.note)}</p>` : ''}</section>`,
    )
  }
  if (a.timeline?.length) {
    parts.push(
      `<section><h2>${escHtml(a.timelineLabel || 'Timeline')}</h2><ol>${a.timeline
        .map((s) => `<li><strong>${escHtml(s.date)} — ${escHtml(s.title)}</strong> ${escHtml(s.text)}</li>`)
        .join('')}</ol></section>`,
    )
  }
  for (const b of a.body) parts.push(renderArticleBlock(b))
  if (a.placeholder !== false) {
    parts.push('<p>Editorial placeholder: this article is sample copy for the Offline Theory site build.</p>')
  }
  if (a.tags?.length) {
    parts.push(`<p>Tags: ${a.tags.map(escHtml).join(', ')}</p>`)
  }
  return `<noscript>\n${parts.join('\n')}\n    </noscript>`
}

/**
 * Plain-HTML fallback for list pages (home, News, Guides...): a real heading,
 * a short intro and links to each article, inside <noscript>. Browsers that
 * run JavaScript ignore it; crawlers and AI tools that do not still get a
 * heading and a crawlable list. Uses only existing titles and addresses.
 */
function renderListNoscript({ h1, intro, siteRoot, links }) {
  const items = links
    .map((l) => `<li><a href="${escAttr(l.href)}">${escHtml(l.text)}</a></li>`)
    .join('\n')
  const nav = [
    ['News', 'news'],
    ['Analysis', 'analysis'],
    ['Tools', 'tools'],
    ['Guides', 'guides'],
    ['Training', 'awareness-training'],
    ['About', 'about'],
  ]
    .map(([text, slug]) => `<a href="${siteRoot}/${slug}/">${text}</a>`)
    .join(' | ')
  return `<noscript>\n<h1>${escHtml(h1)}</h1>\n<p>${escHtml(intro)}</p>\n<p>${nav}</p>\n<ul>\n${items}\n</ul>\n    </noscript>`
}

const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Plain-text About page for crawlers and AI tools, inside <noscript>. The
 * flipbook shows these words as page images; this carries the same copy,
 * transcribed from the About magazine pages (src/assets/about/pdf).
 */
function renderAboutNoscript(siteRoot) {
  return `<noscript>
<h1>About Offline Theory</h1>
<p>Offline Theory. An independent publishing initiative exploring cybersecurity, technology, and the culture of the internet.</p>
<p>By Jamiah McQuiller</p>
<p>We started from a simple observation: the systems that shape everyday life are discussed either in jargon or in panic. Offline Theory sits in between.</p>
<p>We write about security the way a good magazine writes about architecture-with attention to how things are built, who they serve, and what they cost.</p>
<p>The name is a reminder, not a rule. Stepping away from the network, even briefly, is often the clearest way to understand it.</p>
<h2>Editorial principles</h2>
<ol>
<li><strong>Plain language.</strong> Security writing should be readable by the people it affects. We define our terms and skip the fear.</li>
<li><strong>Verification.</strong> Claims about vulnerabilities and incidents are sourced to advisories, researchers or primary documents.</li>
<li><strong>Independence.</strong> We do not publish vendor-written copy. When an article includes affiliate links, we say so next to those links.</li>
<li><strong>Restraint.</strong> We publish less, on purpose. A weekly dispatch, a quarterly journal, and nothing that exists only to fill a feed.</li>
</ol>
<h2>Founder &amp; Editor</h2>
<p>Jamiah McQuiller</p>
<p>A cybersecurity professional, technologist, and storyteller exploring the intersection of security, technology, and internet culture.</p>
<h2>Contact</h2>
<p>General inquiries: <a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a></p>
<p>For media inquiries, partnerships, or creative collaborations, we welcome conversations that explore security, technology, and internet culture.</p>
<p>Studio address: Offline Theory, Flint, Michigan, United States.</p>
<p><a href="${siteRoot}/">Offline Theory</a> | <a href="${siteRoot}/news/">News</a> | <a href="${siteRoot}/guides/">Guides</a> | <a href="${siteRoot}/disclosure/">Disclosure</a></p>
    </noscript>`
}

/** RSS 2.0 feed of the public articles (not the noindex sample copy), newest first. */
function renderRss(siteUrl, siteName, description) {
  const items = ARTICLES
    .filter((a) => !a.noindex && a.placeholder === false)
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.date.localeCompare(x.a.date) || y.i - x.i)
    .map(({ a }) => a)
  const latest = items[0]?.date
  const body = items
    .map((a) => {
      const link = `${siteUrl}/article/${a.slug}/`
      // Articles carry a date but no time of day, so items are stamped at noon UTC on that date.
      const pub = new Date(`${a.date}T12:00:00Z`).toUTCString()
      return `    <item>
      <title>${xmlEsc(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pub}</pubDate>
      <dc:creator>${xmlEsc(a.author)}</dc:creator>
      <category>${xmlEsc(a.category || a.section)}</category>
      <description>${xmlEsc(a.dek)}</description>
    </item>`
    })
    .join('\n')
  const built = latest ? new Date(`${latest}T12:00:00Z`).toUTCString() : new Date().toUTCString()
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xmlEsc(siteName)}</title>
    <link>${siteUrl}/</link>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${xmlEsc(description)}</description>
    <language>en-us</language>
    <lastBuildDate>${built}</lastBuildDate>
${body}
  </channel>
</rss>
`
}

/**
 * Static hosts without SPA rewrites (GitHub Pages) return 404 for deep links.
 * This writes a copy of index.html for every known route with that route's
 * <title>, description, canonical, Open Graph, Twitter, and JSON-LD baked in
 * so crawlers and social scrapers do not have to run JavaScript. 404.html is
 * the fallback for anything else. Visible design is unchanged: the document
 * body is still the empty #root shell that React hydrates in the browser.
 */

/**
 * Preload the two masthead face files (Inter + Bodoni Moda, latin opsz)
 * so the home-page wordmark paints with the display fonts instead of a fallback.
 */
function preloadMastheadFonts() {
  return {
    name: 'preload-masthead-fonts',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      const hrefs = []
      for (const file of Object.keys(ctx.bundle)) {
        if (
          file.endsWith('.woff2') &&
          /inter-latin-opsz-normal|bodoni-moda-latin-opsz-normal|archivo-latin-wdth-normal/.test(file) &&
          !/italic|latin-ext/.test(file)
        ) {
          hrefs.push(file)
        }
      }
      hrefs.sort()
      const tags = hrefs
        .map(
          (file) =>
            `    <link rel="preload" href="${base}${file}" as="font" type="font/woff2" crossorigin />`,
        )
        .join('\n')
      if (!tags) return html
      return html.replace('</head>', `${tags}\n  </head>`)
    },
  }
}

function findHashedAsset(dist, prefix) {
  const dir = path.join(dist, 'assets')
  if (!fs.existsSync(dir)) return null
  const match = fs.readdirSync(dir).find(
    (f) => f === prefix || f.startsWith(prefix + '-') || f.startsWith(prefix + '.'),
  )
  return match ? `${base}assets/${match}`.replace(/\/{2,}/g, '/') : null
}

function staticRoutes() {
  return {
    name: 'offline-theory-static-routes',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist')
      const indexPath = path.join(dist, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const html = fs.readFileSync(indexPath, 'utf8')
      const setOrInsert = (doc, pattern, replacement, insertBeforeHeadEnd) => {
        if (pattern.test(doc)) return doc.replace(pattern, replacement)
        return doc.replace('</head>', `    ${insertBeforeHeadEnd}\n  </head>`)
      }
      const setAttr = (doc, pattern, value, tag) =>
        setOrInsert(doc, pattern, `$1${esc(value)}$2`, tag)

      const page = ({ title, exactTitle, desc, ogDesc, route, type = 'website', image, publishedTime, author, jsonLd, noindex = false, article = null, noscriptHtml = null, embeddedHtml = null }) => {
        const full = exactTitle || (title ? pageTitle(title) : HOME_OG_TITLE)
        const url = route == null ? null : `${siteUrl}/${route ? route + '/' : ''}`
        const socialDesc = ogDesc || desc
        const img = image || {
          url: `${siteUrl}${DEFAULT_SOCIAL.path}`,
          width: DEFAULT_SOCIAL.width,
          height: DEFAULT_SOCIAL.height,
          type: DEFAULT_SOCIAL.type,
          alt: DEFAULT_SOCIAL.alt,
        }
        let out = html
        out = setOrInsert(out, /<title>.*?<\/title>/, `<title>${esc(full)}</title>`, `<title>${esc(full)}</title>`)
        out = setAttr(out, /(<meta name="description" content=")[^"]*(")/, desc, `<meta name="description" content="${esc(desc)}" />`)
        out = setAttr(out, /(<meta property="og:title" content=")[^"]*(")/, full, `<meta property="og:title" content="${esc(full)}" />`)
        out = setAttr(out, /(<meta property="og:description" content=")[^"]*(")/, socialDesc, `<meta property="og:description" content="${esc(socialDesc)}" />`)
        out = setAttr(out, /(<meta property="og:type" content=")[^"]*(")/, type, `<meta property="og:type" content="${esc(type)}" />`)
        if (url) {
          out = setAttr(out, /(<link rel="canonical" href=")[^"]*(")/, url, `<link rel="canonical" href="${esc(url)}" />`)
          out = setAttr(out, /(<meta property="og:url" content=")[^"]*(")/, url, `<meta property="og:url" content="${esc(url)}" />`)
        }
        out = setAttr(out, /(<meta property="og:image" content=")[^"]*(")/, img.url, `<meta property="og:image" content="${esc(img.url)}" />`)
        out = setAttr(out, /(<meta property="og:image:width" content=")[^"]*(")/, String(img.width), `<meta property="og:image:width" content="${esc(String(img.width))}" />`)
        out = setAttr(out, /(<meta property="og:image:height" content=")[^"]*(")/, String(img.height), `<meta property="og:image:height" content="${esc(String(img.height))}" />`)
        out = setAttr(out, /(<meta property="og:image:alt" content=")[^"]*(")/, img.alt, `<meta property="og:image:alt" content="${esc(img.alt)}" />`)
        out = setAttr(out, /(<meta property="og:image:type" content=")[^"]*(")/, img.type, `<meta property="og:image:type" content="${esc(img.type)}" />`)
        out = setAttr(out, /(<meta name="twitter:title" content=")[^"]*(")/, full, `<meta name="twitter:title" content="${esc(full)}" />`)
        out = setAttr(out, /(<meta name="twitter:description" content=")[^"]*(")/, socialDesc, `<meta name="twitter:description" content="${esc(socialDesc)}" />`)
        out = setAttr(out, /(<meta name="twitter:image" content=")[^"]*(")/, img.url, `<meta name="twitter:image" content="${esc(img.url)}" />`)
        out = setAttr(out, /(<meta name="twitter:image:alt" content=")[^"]*(")/, img.alt, `<meta name="twitter:image:alt" content="${esc(img.alt)}" />`)
        if (noindex) {
          const robots = noindex === true ? 'noindex, follow' : String(noindex)
          out = setAttr(out, /(<meta name="robots" content=")[^"]*(")/, robots, `<meta name="robots" content="${esc(robots)}" />`)
        }
        if (publishedTime) {
          out = setAttr(out, /(<meta property="article:published_time" content=")[^"]*(")/, publishedTime, `<meta property="article:published_time" content="${esc(publishedTime)}" />`)
        }
        if (author) {
          out = setAttr(out, /(<meta property="article:author" content=")[^"]*(")/, author, `<meta property="article:author" content="${esc(author)}" />`)
        }
        // Exactly one structured-data block per page. Pages without their own
        // schema get the site-wide WebSite + NewsMediaOrganization + Person graph.
        {
          const script = jsonLdScript(jsonLd || websiteJsonLd({
            url: url || `${siteUrl}/`,
            description: DEFAULT_DESC,
          }))
          out = out.replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')
          out = out.replace('</head>', `    ${script}\n  </head>`)
        }
        if (article) {
          // Replace the generic "requires JavaScript" noscript with the
          // article's full text, so the served HTML carries the article
          // without JavaScript. The replacer function avoids `$` in article
          // text being treated as a replacement pattern.
          out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, () => renderArticleNoscript(article))
        }
        if (noscriptHtml) {
          out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscriptHtml)
        }
        if (embeddedHtml) {
          out = out.replace('<div id="root"></div>', (m) => `${m}\n    ${embeddedHtml}`)
        }
        return out
      }

      const aboutDesc = 'The mission, principles and editor of Offline Theory, an independent cybersecurity journal.'
      const searchDesc = 'Search every cybersecurity article, guide and briefing in Offline Theory.'
      const threatMapDesc = 'A map of attack activity between countries from Cloudflare Radar, plus scanning sources, ports and exploited vulnerabilities, refreshed every 30 minutes.'
      const listed = ARTICLES.filter((a) => !a.hideFromSection)
      const latestIn = (slug) => listed
        .filter((a) => a.section === slug || (a.alsoIn || []).includes(slug))
        .map((a) => a.date)
        .sort()
        .at(-1)
      const latestAny = [...ARTICLES.map((a) => a.date)].sort().at(-1)

      // The Watch: slim list index + real pages for recent and urgent advisories.
      // Both come from the advisories.json committed in public/watch/, so the
      // files shipped in dist always match the full feed shipped beside them.
      const WATCH_DESC = 'Known exploited vulnerabilities with CVSS scores, fixes and official sources, updated hourly from the CISA KEV catalog.'
      let watchFeed = null
      try {
        watchFeed = JSON.parse(fs.readFileSync(path.resolve('public/watch/advisories.json'), 'utf8'))
        if (!Array.isArray(watchFeed.advisories)) watchFeed = null
      } catch {
        watchFeed = null
      }
      if (watchFeed) writeLiteFeed(watchFeed, path.join(dist, 'watch'))
      const watchPages = watchFeed ? selectWatchPages(watchFeed.advisories) : []

      const routes = [
        ...SECTIONS.map((s) => {
          const title = s.seoTitle || s.title
          const desc = s.seoDescription || s.description
          const url = `${siteUrl}/${s.slug}/`
          return {
            route: s.slug,
            title,
            desc,
            lastmod: latestIn(s.slug),
            jsonLd: collectionJsonLd({ name: pageTitle(title), description: desc, url }),
            noscriptHtml: renderListNoscript({
              h1: s.title,
              intro: desc,
              siteRoot: siteUrl,
              links: articlesInSection(s.slug).filter((a) => !a.noindex).map((a) => ({ href: `${siteUrl}/article/${a.slug}/`, text: a.title })),
            }),
          }
        }),
        // Section pagination: /<section>/page/<n>/ for n = 2..last, so a direct
        // visit or reload on GitHub Pages gets a real file (HTTP 200) with its
        // own title and self-referencing canonical.
        ...SECTIONS.flatMap((s) => {
          const all = articlesInSection(s.slug)
          const pages = sectionPageCount(all.length, SECTION_PAGE_SIZE)
          const baseTitle = s.seoTitle || s.title
          const desc = s.seoDescription || s.description
          return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => {
            const n = i + 2
            const title = `${baseTitle} — Page ${n}`
            const url = `${siteUrl}/${s.slug}/page/${n}/`
            const slice = all.slice((n - 1) * SECTION_PAGE_SIZE, n * SECTION_PAGE_SIZE)
            return {
              route: `${s.slug}/page/${n}`,
              title,
              desc,
              lastmod: latestIn(s.slug),
              jsonLd: collectionJsonLd({ name: pageTitle(title), description: desc, url }),
              noscriptHtml: renderListNoscript({
                h1: `${s.title} — Page ${n}`,
                intro: desc,
                siteRoot: siteUrl,
                links: [
                  ...slice.filter((a) => !a.noindex).map((a) => ({ href: `${siteUrl}/article/${a.slug}/`, text: a.title })),
                  { href: n - 1 === 1 ? `${siteUrl}/${s.slug}/` : `${siteUrl}/${s.slug}/page/${n - 1}/`, text: `Previous page (${n - 1})` },
                  ...(n < pages ? [{ href: `${siteUrl}/${s.slug}/page/${n + 1}/`, text: `Next page (${n + 1})` }] : []),
                ],
              }),
            }
          })
        }),
        {
          route: 'about',
          exactTitle: 'About Offline Theory',
          desc: aboutDesc,
          noscriptHtml: renderAboutNoscript(siteUrl),
          jsonLd: aboutJsonLd({ url: `${siteUrl}/about/`, description: aboutDesc }),
        },
        { route: 'privacy', title: 'Privacy policy', desc: 'How OFFLINE THEORY collects and uses information, including the newsletter, hosting, and affiliate links.' },
        // Support and Work-with-me stay noindex (out of the sitemap) until their
        // account links in src/data/monetization.js are filled in and approved.
        { route: 'support', title: 'Support', desc: 'How OFFLINE THEORY pays for itself, and the ways to support independent security reporting.', noindex: true },
        { route: 'work-with-me', title: 'Work with me', desc: 'Technical writing and security documentation from the editor of OFFLINE THEORY.', noindex: true },
        { route: 'disclosure', title: 'Affiliate and sponsorship disclosure', desc: 'How OFFLINE THEORY earns money, which links are affiliate links, and the editorial rules that apply to them.' },
        // Search is a utility page: keep it crawlable but out of the index and the sitemap.
        { route: 'search', title: 'Search Articles', desc: searchDesc, noindex: true },
        {
          route: 'threat-map',
          title: 'Live Cyber Threat Map',
          desc: threatMapDesc,
          image: {
            url: `${siteUrl}${THREAT_MAP_SOCIAL.path}`,
            width: THREAT_MAP_SOCIAL.width,
            height: THREAT_MAP_SOCIAL.height,
            type: THREAT_MAP_SOCIAL.type,
            alt: THREAT_MAP_SOCIAL.alt,
          },
        },
        // Pages added after the last prerender pass. Without a file here GitHub Pages answers
        // their direct addresses with a 404 status even though the page loads in a browser.
        { route: 'services', title: 'Services', desc: 'Consulting services from the editor of Offline Theory: vulnerability and risk assessments, compliance and policy writing, and security documentation.' },
        { route: 'watch', title: 'The Watch', desc: WATCH_DESC, noscriptHtml: renderWatchIndexNoscript({ intro: WATCH_DESC, advisories: watchPages, siteUrl }) },
        { route: 'watch/daily-signal', title: 'The Daily Signal', desc: 'A consolidated daily intelligence briefing from The Watch: what is new, what changed, what is most urgent, and what to do today.' },
        ...watchPages.map((a) => ({
          route: `watch/${a.cveId}`,
          title: watchAdvisoryTitle(a),
          desc: watchAdvisoryDescription(a),
          lastmod: a.lastUpdated || a.dateAdded,
          jsonLd: watchAdvisoryJsonLd({ advisory: a, root: `${siteUrl}/` }),
          noscriptHtml: renderWatchAdvisoryNoscript(a, siteUrl),
          embeddedHtml: renderEmbeddedAdvisory(a, watchFeed.generatedAt),
        })),
        ...ARTICLES.map((a) => {
          const cover = getSeoCover(a.thumb)
          const hashed = cover ? findHashedAsset(dist, cover.filePrefix) : null
          const image = cover && hashed
            ? {
                url: `${siteUrl}${hashed}`,
                width: cover.width,
                height: cover.height,
                type: cover.type,
                alt: cover.alt,
              }
            : undefined
          const url = `${siteUrl}/article/${a.slug}/`
          return {
            route: `article/${a.slug}`,
            title: articleSeoTitle(a),
            desc: articleSeoDescription(a),
            type: 'article',
            article: a,
            image,
            publishedTime: a.date,
            author: a.author,
            noindex: a.noindex || a.placeholder !== false,
            jsonLd: articleJsonLd({
              title: a.title,
              description: articleSeoDescription(a),
              url,
              image: image?.url,
              date: a.date,
              author: a.author,
              section: a.section,
              category: a.category,
            }),
          }
        }),
      ]
      for (const entry of routes) {
        const dir = path.join(dist, entry.route)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), page(entry))
      }
      const homeHtml = page({
        title: '',
        desc: DEFAULT_DESC,
        ogDesc: HOME_OG_DESC,
        route: '',
        noscriptHtml: renderListNoscript({
          h1: 'OFFLINE THEORY',
          intro: DEFAULT_DESC,
          siteRoot: siteUrl,
          links: listedArticles().filter((a) => !a.noindex).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 20).map((a) => ({ href: `${siteUrl}/article/${a.slug}/`, text: a.title })),
        }),
        jsonLd: websiteJsonLd({
          url: `${siteUrl}/`,
          description: HOME_OG_DESC,
        }),
      })
      fs.writeFileSync(indexPath, homeHtml)
      const notFound = page({
        title: 'Page not found',
        desc: 'This page is offline.',
      })
      const notFoundIndexed = notFound.includes('name="robots"')
        ? notFound.replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex$2')
        : notFound.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
      const notFoundClean = notFoundIndexed
        .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
        .replace(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
      fs.writeFileSync(path.join(dist, '404.html'), notFoundClean)
      const sitemapUrls = [
        { loc: `${siteUrl}/`, lastmod: latestAny },
        ...routes.filter((r) => !r.noindex).map((r) => {
          const loc = `${siteUrl}/${r.route}/`
          const lastmod = r.publishedTime || r.lastmod
          return lastmod ? { loc, lastmod } : { loc }
        }),
      ]
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((u) => {
          const last = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''
          return `  <url>\n    <loc>${u.loc}</loc>${last}\n  </url>`
        }).join('\n')}\n</urlset>\n`,
      )
      fs.writeFileSync(
        path.join(dist, 'rss.xml'),
        renderRss(siteUrl, 'OFFLINE THEORY', DEFAULT_DESC),
      )
      fs.writeFileSync(
        path.join(dist, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      )
    },
  }
}


/**
 * Root route serves the exact Space HTML (space.html, Miah Dec 23, 2026:
 * "just push this"). React build still generates every existing route
 * (articles, sections, Watch, Threat Map, legacy) from index.html; this
 * plugin runs after staticRoutes and overwrites only dist/index.html.
 * Threat Map and Watch inside space.html fetch live JSON at runtime
 * (/data/threat-map.json, /watch/advisories.json) with baked fallback.
 */

/**
 * Volt search index: exposes only the text Volt needs (slug, title, section,
 * date, dek, tags, incident status, body text, and each article's "what to do"
 * steps) as the virtual module `virtual:volt-index`, so the Volt bundle does not
 * carry the full article objects, cover metadata or other page data.
 */
function voltIndex() {
  const id = '\0virtual:volt-index'
  return {
    name: 'offline-theory-volt-index',
    resolveId(source) {
      if (source === 'virtual:volt-index') return id
      return null
    },
    load(resolved) {
      if (resolved !== id) return null
      const plain = (v) => {
        if (v == null) return ''
        if (typeof v === 'string') return v
        if (Array.isArray(v)) return v.map(plain).join('')
        if (typeof v === 'object') return plain(v.text ?? v.items ?? '')
        return ''
      }
      const adviceOf = (a) => {
        const body = a.body || []
        const i = body.findIndex((b) => /^h[23]$/.test(b.type) && /should do|what to do|if you already clicked|do most of it yourself/i.test(plain(b.text)))
        if (i < 0) return []
        for (let j = i + 1; j < body.length && j < i + 4; j += 1) {
          const b = body[j]
          if (/^h[23]$/.test(b.type)) break
          const items = Array.isArray(b.items) ? b.items : Array.isArray(b.text) ? null : null
          if (items && items.length) return items.map(plain).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean)
        }
        return []
      }
      const text = (a) => {
        const collect = (value) => {
          if (value == null) return ''
          if (typeof value === 'string') return value
          if (Array.isArray(value)) return value.map(collect).join(' ')
          if (value.text) return value.text
          return ''
        }
        return [
          a.title, a.dek, a.section, a.category, a.author, a.volume, ...(a.tags || []),
          ...(a.body || []).flatMap((b) => [collect(b.text), collect(b.items), collect(b.headers), collect(b.rows), collect(b.caption)]),
        ].filter(Boolean).join(' ')
      }
      const rows = listedArticles().map((a) => ({
        slug: a.slug,
        title: a.title,
        seoTitle: a.seoTitle || '',
        section: a.section,
        date: a.date,
        dek: a.dek || '',
        tags: a.tags || [],
        status: a.incident?.status || '',
        text: text(a),
        advice: adviceOf(a),
        placeholder: a.placeholder !== false,
      }))
      return 'export default ' + JSON.stringify(rows)
    },
  }
}

/**
 * Volt on the homepage: the root route is the standalone space.html, so add
 * the Volt entry script (built from src/volt-standalone.jsx) to
 * dist/index.html only. space.html itself is not modified.
 */
function injectVoltIntoHomepage(dist) {
  const assets = path.join(dist, 'assets')
  const js = fs.readdirSync(assets).find((f) => /^volt-standalone-[\w-]+\.js$/.test(f))
  if (!js) return
  const file = path.join(dist, 'index.html')
  let html = fs.readFileSync(file, 'utf8')
  if (html.includes('volt-standalone-')) return
  const prefix = base.replace(/\/$/, '')
  const cssFile = fs.readdirSync(assets).find((f) => /^VoltBot-[\w-]+\.css$/.test(f))
  const cssTag = cssFile ? '<link rel="stylesheet" crossorigin href="' + prefix + '/assets/' + cssFile + '">\n' : ''
  const tag = cssTag + '<script type="module" crossorigin src="' + prefix + '/assets/' + js + '"></script>\n'
  html = html.replace(/<\/body>/i, tag + '</body>')
  fs.writeFileSync(file, html)
}

function spaceRoot() {
  return {
    name: 'offline-theory-space-root',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist')
      const space = path.resolve('space.html')
      if (!fs.existsSync(space)) return
      fs.copyFileSync(space, path.join(dist, 'index.html'))
      injectVoltIntoHomepage(dist)
    },
  }
}

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      input: {
        index: path.resolve('index.html'),
        'volt-standalone': path.resolve('src/volt-standalone.jsx'),
      },
    },
  },
  plugins: [react(), preloadMastheadFonts(), staticRoutes(), spaceRoot(), voltIndex()],
})
