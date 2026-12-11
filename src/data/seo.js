import { getSection } from './sections.js'

export const SITE_NAME = 'Offline Theory'
export const SITE_BRAND = 'OFFLINE THEORY'
export const DEFAULT_DESC =
  'Independent cybersecurity news, analysis and plain-language guides on breaches, privacy and the tools that protect you.'
export const HOME_OG_TITLE = 'Offline Theory — Cybersecurity News and Guides'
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
    jobTitle: 'Editor',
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
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function websiteJsonLd({ url, description }) {
  const root = rootOf(url) || url
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${root}#website`,
        name: SITE_BRAND,
        alternateName: SITE_NAME,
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

export function jsonLdScript(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json" id="ot-jsonld">${json}</script>`
}
