// watch-pages.mjs — build-time helpers that give THE WATCH real, crawlable
// pages for the advisories people actually search for.
//
// GitHub Pages cannot rewrite /watch/CVE-... to the app, so without a real
// file those addresses answer "404" to crawlers even though the app opens them
// for people. vite.config.js uses these helpers to write dist/watch/<CVE>/index.html
// for a bounded, useful set of advisories. Every other CVE keeps working through
// the app's 404.html fallback, exactly as before.

const DAY = 24 * 60 * 60 * 1000

export const WATCH_PAGE_LIMITS = {
  recentDays: 90, // everything added to the feed in the last 90 days
  dueWithinDays: 14, // plus anything whose fix is due in the next 14 days
  max: 200, // never more than this many pages, so the build stays fast
}

const CVE_ID = /^CVE-\d{4}-\d{4,}$/

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escAttr = (s) => escHtml(s).replace(/"/g, '&quot;')

const isCurated = (a) => a.exploitationStatus !== 'known-exploited' || !a.cisaCatalogUrl

/**
 * Pick which advisories get their own pre-built page.
 * Priority when over the cap: curated vendor advisories, then fixes due soon,
 * then the most recently added.
 */
export function selectWatchPages(advisories, now = Date.now(), limits = WATCH_PAGE_LIMITS) {
  const picked = new Map()
  const rank = (a) => {
    if (isCurated(a)) return 0
    if (isDueWithin(a, now, limits.dueWithinDays)) return 1
    return 2
  }
  const wanted = advisories.filter((a) => {
    if (!CVE_ID.test(a.cveId || '')) return false
    if (isCurated(a)) return true
    if (isDueWithin(a, now, limits.dueWithinDays)) return true
    const added = a.dateAdded ? new Date(`${a.dateAdded}T00:00:00Z`).getTime() : NaN
    return Number.isFinite(added) && now - added <= limits.recentDays * DAY
  })
  wanted
    .sort((x, y) => rank(x) - rank(y) || (y.dateAdded || '').localeCompare(x.dateAdded || '') || x.cveId.localeCompare(y.cveId))
    .slice(0, limits.max)
    .forEach((a) => picked.set(a.cveId, a))
  return [...picked.values()].sort(
    (x, y) => (y.dateAdded || '').localeCompare(x.dateAdded || '') || x.cveId.localeCompare(y.cveId),
  )
}

function isDueWithin(a, now, days) {
  if (!a.dueDate) return false
  const diff = new Date(`${a.dueDate}T00:00:00Z`).getTime() - now
  return Number.isFinite(diff) && diff >= -DAY && diff <= days * DAY
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
function longDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '')
  return m ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : null
}

function exploitation(a) {
  if (a.exploitationStatus === 'known-exploited') return 'Known exploited (CISA KEV)'
  if (a.exploitationStatus === 'exploited-reported') return 'Exploitation reported by vendor (not yet in CISA KEV)'
  return 'Exploitation status not stated'
}

/**
 * Plain-HTML summary of one advisory, placed in <noscript> so crawlers and AI
 * tools that do not run scripts can read it. People with scripts on never see
 * it; the app renders the same facts. Mirrors WatchDetailPage.jsx.
 */
export function renderWatchAdvisoryNoscript(a, siteUrl) {
  const facts = []
  const add = (label, value) => { if (value) facts.push(`<li>${escHtml(label)}: ${escHtml(value)}</li>`) }
  add('Vendor', a.vendor || 'Not stated in the source')
  add('Product', a.product || 'Not stated in the source')
  add('CVSS', a.cvss ? `${a.cvss.baseScore} (${a.cvss.baseSeverity})` : 'Not available yet')
  add('Exploitation status', exploitation(a))
  add('Known ransomware use', a.knownRansomwareCampaignUse ? 'Yes' : 'No')
  add('Added', longDate(a.dateAdded))
  add('Fix due', longDate(a.dueDate) || 'Not stated in the source')
  add('Last updated', longDate(a.lastUpdated))
  const links = []
  const link = (href, text) => { if (href) links.push(`<li><a href="${escAttr(href)}">${escHtml(text)}</a></li>`) }
  link(a.vendorSourceUrl, 'Vendor advisory')
  link(a.nvdUrl, `NVD entry for ${a.cveId}`)
  link(a.cisaCatalogUrl, 'CISA Known Exploited Vulnerabilities catalog')
  const parts = [
    `<h1>${escHtml(a.cveId)}</h1>`,
    `<p>${escHtml(a.vulnerabilityName || 'Vulnerability name not provided in the source.')}</p>`,
    `<ul>${facts.join('')}</ul>`,
    `<h2>What it is</h2><p>${escHtml(a.description || 'No description provided in the source advisory.')}</p>`,
    `<h2>Fix / required action</h2><p>${escHtml(a.requiredAction || 'No required action stated in the source advisory.')}</p>`,
    `<h2>Official sources</h2><ul>${links.join('')}</ul>`,
    `<p><a href="${siteUrl}/watch/">Back to The Watch</a> | <a href="${siteUrl}/watch/daily-signal/">The Daily Signal</a></p>`,
  ]
  return `<noscript>\n${parts.join('\n')}\n    </noscript>`
}

/** Plain-HTML list for /watch/ itself: heading, intro, and a link to every pre-built advisory page. */
export function renderWatchIndexNoscript({ intro, advisories, siteUrl }) {
  const items = advisories
    .map((a) => `<li><a href="${siteUrl}/watch/${a.cveId}/">${escHtml(a.cveId)}</a> — ${escHtml([a.vendor, a.product].filter(Boolean).join(' '))}: ${escHtml(a.vulnerabilityName || '')}</li>`)
    .join('\n')
  return `<noscript>\n<h1>The Watch</h1>\n<p>${escHtml(intro)}</p>\n<p><a href="${siteUrl}/watch/daily-signal/">The Daily Signal</a> | <a href="${siteUrl}/watch/advisories.json">JSON feed</a></p>\n<h2>Recent and urgent advisories</h2>\n<ul>\n${items}\n</ul>\n    </noscript>`
}

/** JSON copy of the advisory, safe to place inside a <script type="application/json"> tag. */
export function renderEmbeddedAdvisory(advisory, generatedAt) {
  const json = JSON.stringify({ generatedAt, advisory }).replace(/</g, '\\u003c')
  return `<script type="application/json" id="watch-advisory">${json}</script>`
}
