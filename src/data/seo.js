import { getSection } from './sections.js'

export const SITE_NAME = 'Offline Theory'
export const SITE_BRAND = 'OFFLINE THEORY'
export const DEFAULT_DESC =
  'Independent cybersecurity news, analysis and plain-language guides on breaches, privacy and the tools that protect you.'
export const HOME_OG_TITLE = 'OFFLINE THEORY — Cybersecurity News and Guides'
export const HOME_OG_DESC = DEFAULT_DESC

export const DEFAULT_SOCIAL = {
  path: '/assets/offline-theory-social.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'OFFLINE THEORY — The Digital Security Journal',
}

export function pageTitle(title) {
  return title ? `${title} — ${SITE_NAME}` : HOME_OG_TITLE
}

/** Document title and meta description for an article. On-page headline and dek stay unchanged. */
export function articleSeoTitle(a) {
  return a.seoTitle || a.title
}

export function articleSeoDescription(a) {
  return a.seoDescription || a.dek
}

export function collectionJsonLd({ name, description, url }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: SITE_BRAND, url: url ? new URL('/', url).origin + '/' : undefined },
  }
}

/** Pick the largest URL from a srcset string. */
export function largestSrc(srcSet, fallback) {
  if (!srcSet) return fallback
  let best = fallback
  let bestW = -1
  for (const part of srcSet.split(',')) {
    const [url, w] = part.trim().split(/\s+/)
    const n = Number.parseInt(w, 10)
    if (url && n > bestW) {
      best = url
      bestW = n
    }
  }
  return best
}

const EDITOR_NAME = 'Jamiah McQuiller'
const ORG_SAME_AS = [
  'https://www.instagram.com/offlinetheory/',
  'https://github.com/offlinetheory',
]
const EDITOR_SAME_AS = [
  'https://www.linkedin.com/in/jamiahmcquiller',
  'https://github.com/jamiahmcquiller',
  'https://jamiahmcquiller.github.io/',
  'https://jamiahmcquiller.github.io/about.html',
]
const FLINT = {
  '@type': 'PostalAddress',
  addressLocality: 'Flint',
  addressRegion: 'MI',
  addressCountry: 'US',
}

const rootOf = (url) => (url ? new URL('/', url).origin + '/' : undefined)

/** The publication, described once so Google and AI tools can tie the site to its profiles. */
function organizationNode(root) {
  return {
    '@type': 'NewsMediaOrganization',
    '@id': `${root}#organization`,
    name: SITE_BRAND,
    alternateName: SITE_NAME,
    url: root,
    description: DEFAULT_DESC,
    logo: { '@type': 'ImageObject', url: `${root}favicon.svg` },
    foundingLocation: { '@type': 'Place', address: FLINT },
    founder: { '@id': `${root}about/#editor` },
    sameAs: ORG_SAME_AS,
  }
}

/** The editor. Other bylines stay a plain name. */
function personNode(root, name) {
  if (name !== EDITOR_NAME) return { '@type': 'Person', name }
  return {
    '@type': 'Person',
    '@id': `${root}about/#editor`,
    name: EDITOR_NAME,
    jobTitle: 'Founder and Editor',
    image: 'https://jamiahmcquiller.github.io/images/Portfolio.jpeg',
    url: `${root}about/`,
    address: FLINT,
    worksFor: { '@id': `${root}#organization` },
    sameAs: EDITOR_SAME_AS,
  }
}

export function articleJsonLd({
  title,
  description,
  url,
  image,
  date,
  author,
  section,
  category,
  faq,
}) {
  const type = section === 'news' ? 'NewsArticle' : 'Article'
  const root = rootOf(url)
  const article = {
    '@type': type,
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    author: root ? personNode(root, author) : { '@type': 'Person', name: author },
    publisher: root ? { ...organizationNode(root) } : { '@type': 'Organization', name: SITE_BRAND },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  if (image) article.image = [image]
  const sectionLabel = category || section
  if (sectionLabel) article.articleSection = sectionLabel
  const graph = [article]
  const sec = getSection(section)
  if (root && sec) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: root },
        { '@type': 'ListItem', position: 2, name: sec.name, item: `${root}${sec.slug}/` },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    })
  }
  // Question-and-answer label for the article's visible "Questions readers ask"
  // block. The text matches what is shown on the page word for word.
  if (url && faq?.length) graph.push(faqPageNode(url, faq))
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** Plain text of an inline value (string, or array of strings and { text } link parts). */
export function plainText(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(plainText).join('')
  return value.text || ''
}

function faqPageNode(url, faq) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: plainText(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  }
}

/** Michigan coverage hub: a collection page about Michigan, listing the stories it links to. */
export function michiganJsonLd({ name, description, url, items }) {
  const root = rootOf(url)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        name,
        description,
        url,
        inLanguage: 'en-US',
        isPartOf: { '@id': `${root}#website` },
        publisher: { '@id': `${root}#organization` },
        about: { '@type': 'State', name: 'Michigan', containedInPlace: { '@type': 'Country', name: 'United States' } },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: it.url, name: it.name })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: root },
          { '@type': 'ListItem', position: 2, name: 'Michigan', item: url },
        ],
      },
      organizationNode(root),
    ],
  }
}

export function websiteJsonLd({ url, description }) {
  const root = rootOf(url) || url
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${root}#website`,
        // Google's site-name signal: the preferred name plus the other spelling.
        name: SITE_BRAND,
        alternateName: [SITE_NAME],
        url: root,
        description: description || HOME_OG_DESC,
        inLanguage: 'en-US',
        publisher: { '@id': `${root}#organization` },
      },
      organizationNode(root),
      { ...personNode(root, EDITOR_NAME) },
    ],
  }
}

export function aboutJsonLd({ url, description }) {
  const root = rootOf(url)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: pageTitle('About'),
        url,
        description,
        isPartOf: { '@id': `${root}#website` },
        about: { '@id': `${root}#organization` },
        mainEntity: { '@id': `${root}about/#editor` },
      },
      organizationNode(root),
      personNode(root, EDITOR_NAME),
    ],
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-24 -> "Dec 24, 2026" (no time zone math, the feed dates are plain calendar dates). */
function shortDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '')
  return m ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : null
}

function clip(text, max) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : cut.length).replace(/[\s,;:.-]+$/, '')}…`
}

/**
 * Browser-tab / search title for an advisory page, without the site suffix
 * (pageTitle adds " — Offline Theory"). Keeps the whole title near 60
 * characters by dropping the product, then the vendor, if the name is long.
 */
export function watchAdvisoryTitle(a) {
  const budget = 60 - ` — ${SITE_NAME}`.length
  const vendor = (a.vendor || '').trim()
  const product = (a.product || '').trim()
  const both = vendor && product && !product.toLowerCase().startsWith(vendor.toLowerCase())
    ? `${vendor} ${product}`
    : product || vendor
  for (const label of [both, product, vendor]) {
    if (!label) continue
    const t = `${a.cveId} (${label})`
    if (t.length <= budget) return t
  }
  return a.cveId
}

/** Meta description (160 characters or fewer) built only from fields the feed carries. */
export function watchAdvisoryDescription(a) {
  const max = 160
  const name = (a.vulnerabilityName || '').trim().replace(/[.\s]+$/, '')
  const head = name ? `${a.cveId}: ${name}.` : `${a.cveId} is tracked by The Watch.`
  const extras = []
  if (a.exploitationStatus === 'known-exploited') extras.push('Known exploited (CISA KEV).')
  else if (a.exploitationStatus === 'exploited-reported') extras.push('Exploitation reported by vendor.')
  if (a.knownRansomwareCampaignUse) extras.push('Linked to ransomware.')
  if (a.cvss && typeof a.cvss.baseScore === 'number') {
    const sev = a.cvss.baseSeverity ? ` ${a.cvss.baseSeverity.charAt(0)}${a.cvss.baseSeverity.slice(1).toLowerCase()}` : ''
    extras.push(`CVSS ${a.cvss.baseScore}${sev}.`)
  }
  if (a.dueDate) extras.push(`Fix due ${shortDate(a.dueDate)}.`)
  let out = clip(head, max)
  for (const e of extras) {
    if (`${out} ${e}`.length <= max) out = `${out} ${e}`
  }
  return out
}

/** TechArticle + BreadcrumbList for one advisory page. `root` is the site origin with a trailing slash. */
export function watchAdvisoryJsonLd({ advisory: a, root }) {
  const url = `${root}watch/${a.cveId}/`
  const org = organizationNode(root)
  const headline = clip(a.vulnerabilityName ? `${a.cveId}: ${a.vulnerabilityName}` : a.cveId, 110)
  const article = {
    '@type': 'TechArticle',
    '@id': `${url}#advisory`,
    headline,
    description: watchAdvisoryDescription(a),
    url,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    articleSection: 'The Watch',
    keywords: [a.cveId, a.vendor, a.product].filter(Boolean).join(', '),
    author: { '@id': org['@id'] },
    publisher: org,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  const published = a.dateAdded || a.firstSeen
  if (published) {
    article.datePublished = published
    article.dateModified = a.lastUpdated || published
  }
  if (a.nvdUrl) article.isBasedOn = a.nvdUrl
  return {
    '@context': 'https://schema.org',
    '@graph': [
      article,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: root },
          { '@type': 'ListItem', position: 2, name: 'The Watch', item: `${root}watch/` },
          { '@type': 'ListItem', position: 3, name: a.cveId, item: url },
        ],
      },
    ],
  }
}

export function jsonLdScript(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json" id="ot-jsonld">${json}</script>`
}
