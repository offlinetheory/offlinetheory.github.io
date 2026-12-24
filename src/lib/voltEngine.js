/**
 * Volt: site-grounded client-side assistant engine.
 *
 * Everything Volt says comes from content that already ships with the site:
 * the article index in src/data/articles.js (titles, deks, tags, body text and
 * the "What to do" lists inside each report) plus a short list of real site
 * pages. No network calls, no API keys, no generated facts.
 *
 * Optional live model hook (not enabled):
 *   If a reviewed backend is ever added, set VITE_VOLT_API_ENDPOINT at build
 *   time to a server you control. Never put a provider API key in client code;
 *   the server should hold it. A future integration can check
 *   VOLT_API_ENDPOINT and, when it is non-empty, POST { query, context } there
 *   and fall back to answerQuery() on any error. Today the value is read but
 *   unused, so Volt always answers from site data.
 */

// Built by the voltIndex plugin in vite.config.js from src/data/articles.js:
// only the fields Volt needs, so the full article data is not shipped twice.
import VOLT_INDEX from 'virtual:volt-index'

const listedArticles = () => VOLT_INDEX.filter((a) => !a.placeholder)
const articleText = (a) => a.text
const formatDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export const VOLT_API_ENDPOINT = (import.meta.env?.VITE_VOLT_API_ENDPOINT || '').trim()

export const VOLT_LINES = {
  greeting: 'You’re here. Good. What are we looking into?',
  quiet: 'Quiet on the wire. I’ll keep watching.',
  verified: 'All clear.',
  signoff: 'Stay sharp. Stay unplugged.',
}

export const STATE_LABELS = {
  idle: 'Idle · Curled',
  observing: 'Observing · Hover',
  thinking: 'Listening · Thinking',
  alert: 'Spark · Alert',
  verified: 'Verified · All-Clear',
  offline: 'Unplugged · Offline',
}

const CONTACT = 'hello@offlinetheory.org'

export const SITE_PAGES = [
  { title: 'Threat Map', href: '/threat-map/', kind: 'Page', dek: 'The live cyber threat map: attack traffic by country, attack type and top targets, powered by Cloudflare Radar.', keys: 'threat map live attacks countries radar' },
  { title: 'The Watch', href: '/watch/', kind: 'Page', dek: 'Known exploited vulnerabilities with CVSS scores, fixes and official sources, updated hourly from the CISA KEV catalog.', keys: 'watch cve vulnerabilities kev exploited advisories patching' },
  { title: 'Daily Signal', href: '/watch/daily-signal/', kind: 'Page', dek: 'The Watch’s daily signal.', keys: 'daily signal' },
  { title: 'News', href: '/news/', kind: 'Section', dek: 'Cybersecurity news and breach reports, written plainly: what happened, what is confirmed, and what to do.', keys: 'news breaches incidents reports' },
  { title: 'Analysis', href: '/analysis/', kind: 'Section', dek: 'Long-form articles, research, and security commentary.', keys: 'analysis long-form research commentary' },
  { title: 'Tools', href: '/tools/', kind: 'Section', dek: 'Password managers, email aliases, data-removal services and other security tools, compared in plain language.', keys: 'tools reviews' },
  { title: 'Learn', href: '/learn/', kind: 'Section', dek: 'Plain-language guides and Security Briefs training videos on the attacks that target people.', keys: 'learn guides training awareness' },
  { title: 'Services', href: '/services/', kind: 'Page', dek: 'Assessments and independent security tools from Offline Theory.', keys: 'services assessment' },
  { title: 'About', href: '/about/', kind: 'Page', dek: 'The mission, principles and editor of Offline Theory, an independent cybersecurity journal.', keys: 'about mission editor founder' },
]

const SECTION_KIND = {
  news: 'News',
  analysis: 'Analysis',
  tools: 'Tools',
  guides: 'Guide',
  'awareness-training': 'Security Briefs',
}

function plain(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(plain).join('')
  if (typeof value === 'object') return plain(value.text ?? value.items ?? '')
  return ''
}

function splitSentences(clean) {
  const out = []
  let cur = ''
  const re = /[.!?]+(?=\s|$)/g
  let last = 0
  let m
  while ((m = re.exec(clean))) {
    const end = m.index + m[0].length
    const before = clean.slice(0, m.index)
    const after = clean.slice(end)
    const abbr = /\b(Dec|Nov|Oct|Sept|Sep|Aug|Jul|Jun|Jan|Feb|Mar|Apr|Mr|Mrs|Ms|Dr|St|vs|Inc|Co|U\.S|No)$/.test(before)
    const decimal = /\d$/.test(before) && /^\d/.test(clean.slice(m.index + 1))
    cur += clean.slice(last, end)
    last = end
    if (!abbr && !decimal && (!after || /^\s+[A-Z“"]/.test(after))) { out.push(cur.trim()); cur = '' }
  }
  cur += clean.slice(last)
  if (cur.trim()) out.push(cur.trim())
  return out.length ? out : [clean]
}

function firstSentences(text, max = 2) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  const parts = splitSentences(clean)
  let out = parts.slice(0, max).join(' ').trim()
  if (out.length > 320) out = `${parts[0].trim()}`
  return out
}

function adviceOf(article) {
  if (Array.isArray(article.advice)) return article.advice
  const body = article.body || []
  const i = body.findIndex((b) => /^h[23]$/.test(b.type) && /should do|what to do|if you already clicked|do most of it yourself/i.test(plain(b.text)))
  if (i < 0) return []
  for (let j = i + 1; j < body.length && j < i + 4; j += 1) {
    const b = body[j]
    if (/^h[23]$/.test(b.type)) break
    if (Array.isArray(b.items) && b.items.length) return b.items.map(plain).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean)
  }
  return []
}

const INDEX = listedArticles().map((a, order) => ({
  article: a,
  order,
  href: `/article/${a.slug}/`,
  title: a.title,
  dek: a.dek || '',
  kind: SECTION_KIND[a.section] || a.section,
  date: a.date,
  tags: (a.tags || []).map((t) => t.toLowerCase()),
  titleLc: `${a.title} ${a.seoTitle || ''}`.toLowerCase(),
  dekLc: (a.dek || '').toLowerCase(),
  bodyLc: articleText(a).toLowerCase(),
}))

const STOP = new Set('a an the and or of to in on for at by with from is are was were be been it its this that these those what whats which who whom whose how do does did i me my we our you your they them their can could should would will just any some about tell show please give find get got have has had there here when where why im ive latest recent new news'.split(' '))

const SYNONYMS = {
  breached: ['breach'], breach: ['breached'], hacked: ['breach', 'cyberattack'], hack: ['breach', 'cyberattack'],
  leak: ['leaked', 'breach'], leaked: ['leak'], passwords: ['password'], phish: ['phishing'], scam: ['phishing', 'scams'],
  scams: ['scam'], guides: ['guide'], sigma: ['michigan', 'cgi'], cgi: ['sigma'], outages: ['outage'], attacks: ['attack'],
}

function tokenize(q) {
  return q.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9.+\-\s]/g, ' ').split(/\s+/).filter(Boolean)
}

function contentTerms(q) {
  return tokenize(q).filter((t) => t.length > 1 && !STOP.has(t))
}

function scoreEntry(e, base) {
  let score = 0
  let matched = 0
  for (const t of base) {
    const variants = [t, ...(SYNONYMS[t] || [])]
    let hit = 0
    for (const v of variants) {
      if (e.titleLc.includes(v)) hit = Math.max(hit, 6)
      else if (e.tags.some((tag) => tag === v || tag.split(/\s+/).includes(v))) hit = Math.max(hit, 4)
      else if (e.dekLc.includes(v)) hit = Math.max(hit, 3)
      else if (v.length > 3 && e.bodyLc.includes(v)) hit = Math.max(hit, 1)
    }
    if (hit) matched += 1
    score += hit
  }
  if (!matched) return 0
  score += matched * 2
  if (matched === base.length && base.length > 1) score += 4
  return score
}

export function searchSite(query, limit = 4) {
  const base = contentTerms(query)
  if (!base.length) return []
  return INDEX.map((e) => ({ e, score: scoreEntry(e, base) }))
    .filter((r) => r.score >= 4)
    .sort((x, y) => y.score - x.score || y.e.date.localeCompare(x.e.date) || y.e.order - x.e.order)
    .filter((r, _, arr) => r.score >= arr[0].score * 0.7)
    .sort((x, y) => y.score - x.score || y.e.date.localeCompare(x.e.date) || y.e.order - x.e.order)
    .slice(0, limit)
}

const linkOf = (e) => ({ title: e.title, href: e.href, kind: e.kind, date: formatDate(e.date) })
const bySlug = (prefix) => INDEX.find((e) => e.article.slug.startsWith(prefix))
const newest = (list) => [...list].sort((x, y) => y.date.localeCompare(x.date) || y.order - x.order)
const latestNews = (n = 4) => newest(INDEX.filter((e) => e.article.section === 'news')).slice(0, n)

const has = (q, re) => re.test(q)

/**
 * Answer a reader query from site content.
 * Returns { state, text, links, steps, note, noMatch }
 * state is 'alert' | 'verified' | 'observing'.
 */
export function answerQuery(raw) {
  const query = String(raw || '').trim()
  const q = query.toLowerCase().replace(/’/g, "'")

  if (!q) return { state: 'observing', text: VOLT_LINES.greeting, links: [] }

  if (/^(hi|hello|hey|hiya|yo|good (morning|afternoon|evening))\b[\s.!?]*$/.test(q)) {
    return { state: 'observing', text: VOLT_LINES.greeting, links: [] }
  }
  if (/\b(thanks|thank you|thx)\b/.test(q) && q.length < 40) return { state: 'verified', text: VOLT_LINES.signoff, links: [] }
  if (/\b(bye|goodbye)\b/.test(q) && q.length < 30) return { state: 'observing', text: VOLT_LINES.signoff, links: [] }

  if (has(q, /\bwho('s| is| are)? (you|volt)\b|\bwhat('s| is) volt\b|\babout volt\b|^volt[\s?]*$/)) {
    return {
      state: 'observing',
      text: 'I’m Volt, the black cat with the plug tail. I watch the wire for Offline Theory and point you to the reporting and guides that matter. Quietly watching. Always unplugged.',
      links: [{ title: 'About Offline Theory', href: '/about/', kind: 'Page' }],
    }
  }
  if (has(q, /what('s| is) offline theory|about offline theory|who (runs|founded|owns|writes|edits)|founder|editor of/)) {
    return {
      state: 'observing',
      text: 'Offline Theory is an independent cybersecurity journal: breaches, cyberattacks, and practical digital safety, reported plainly and without the panic. It was founded and is edited by Jamiah McQuiller in Flint, Michigan.',
      links: [{ title: 'About Offline Theory', href: '/about/', kind: 'Page' }],
    }
  }
  if (has(q, /contact|e-?mail (you|us)|reach (you|out)|get in touch|hello@|send a tip|submit a tip/)) {
    return {
      state: 'verified',
      text: `Write to ${CONTACT}. That reaches the editor directly.`,
      links: [{ title: CONTACT, href: `mailto:${CONTACT}`, kind: 'Email', external: true }, { title: 'About Offline Theory', href: '/about/', kind: 'Page' }],
    }
  }
  if (has(q, /newsletter|subscribe|mailing list/)) {
    return {
      state: 'verified',
      text: 'The newsletter is the weekly dispatch, “Stay offline, in the know.” The signup form sits at the bottom of the section pages.',
      links: [{ title: 'News', href: '/news/', kind: 'Section' }],
    }
  }
  if (has(q, /threat map|attack map|live map/)) {
    const p = SITE_PAGES[0]
    return { state: 'observing', text: `${p.dek} Watch the wire. Know when to pull.`, links: [{ title: p.title, href: p.href, kind: 'Page' }, { title: 'News', href: '/news/', kind: 'Section' }] }
  }
  if (has(q, /\bthe watch\b|known exploited|\bcves?\b|\bkev\b/)) {
    const p = SITE_PAGES[1]
    return { state: 'observing', text: p.dek, links: [{ title: p.title, href: p.href, kind: 'Page' }, { title: 'Daily Signal', href: '/watch/daily-signal/', kind: 'Page' }] }
  }

  const personal = has(q, /\b(i|my|me|we|our|i'm|i’ve|i've)\b.*\b(breach|breached|hack|hacked|compromised|leaked|stolen|phished|scammed|ransomware|malware)|got (breached|hacked|phished|scammed)|been (breached|hacked|phished|compromised)|clicked (a|the|on a)? ?(link|phish)|account (was |got )?(hacked|taken over|compromised)|password (was |got )?(leaked|stolen|exposed)|(am|was) i (affected|hacked|breached)|just got/)
  const urgentTopic = has(q, /breach|hacked|phish|leak|stolen|ransom|outage|compromis|scam|attack/)

  if (personal) {
    const generic = new Set(['breach', 'breached', 'hacked', 'hack', 'phishing', 'phish', 'phished', 'leak', 'leaked', 'password', 'passwords', 'account', 'accounts', 'scam', 'scammed', 'data', 'compromised', 'should', 'after', 'clicked', 'click', 'link', 'links', 'email', 'emails', 'text', 'letter', 'message'])
    const named = contentTerms(query).filter((t) => !generic.has(t))
    const matches = named.length ? searchSite(named.join(' '), 3).filter((r) => r.e.article.section === 'news') : []
    const specific = matches.length && named.some((t) => matches[0].e.titleLc.includes(t))
    if (specific) {
      const top = matches[0].e
      return {
        state: 'alert',
        text: `${firstSentences(top.dek, 2)} Here is what the report says to do.`,
        steps: adviceOf(top.article).slice(0, 3).map((s) => firstSentences(s, 2)),
        links: [linkOf(top), ...matches.slice(1, 3).map((r) => linkOf(r.e))],
      }
    }
    const phishing = has(q, /phish|clicked|scam/)
    const guides = phishing
      ? [bySlug('how-to-spot-a-phish'), bySlug('security-briefs-ep-001')]
      : [bySlug('security-briefs-ep-003'), bySlug('password-managers-compared'), bySlug('how-to-spot-a-phish')]
    const steps = phishing
      ? ['Don’t use links, numbers or attachments from the message. Go to the site directly.', 'If you already entered a password, change it, and anywhere you reused it.']
      : ['Change the affected password, and anywhere you reused it.', 'Turn on multi-factor authentication, and watch for follow-up phishing that uses the leaked details.']
    return {
      state: 'alert',
      text: phishing
        ? 'Slow down before you click anything else. The phishing guide covers the signs, and what to do if you already clicked.'
        : 'Start with the password. Change it, and anywhere you reused it. Then tell me the company, and I’ll find the report.',
      steps,
      links: [...guides.filter(Boolean).map(linkOf), ...latestNews(2).map(linkOf)],
    }
  }

  if (has(q, /(latest|recent|newest|today|this week).*(breach|news|attack|incident|hack|stor)/) || /^(latest|news|breaches|latest breaches|latest news)[\s?]*$/.test(q)) {
    const list = latestNews(4)
    return {
      state: urgentTopic ? 'alert' : 'observing',
      text: 'The newest reports on the wire.',
      links: list.map(linkOf),
    }
  }

  if (has(q, /guide|learn|training|security briefs|how to|privacy|briefs/)) {
    let pool = newest(INDEX.filter((e) => ['guides', 'tools', 'awareness-training'].includes(e.article.section)))
    const terms = contentTerms(query).filter((t) => !['guide', 'guides', 'learn', 'training', 'briefs', 'security', 'how'].includes(t))
    if (terms.length) {
      const ranked = pool.map((e) => ({ e, s: scoreEntry(e, terms) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s)
      if (ranked.length) pool = ranked.map((r) => r.e)
      else pool = []
    }
    const list = pool.slice(0, 4)
    if (list.length) {
      return { state: 'verified', text: `${VOLT_LINES.verified} Start with these. Plain steps, no panic.`, links: [...list.map(linkOf), { title: 'Learn', href: '/learn/', kind: 'Section' }] }
    }
  }

  const results = searchSite(query, 4)
  if (results.length) {
    const top = results[0]
    const e = top.e
    const strong = top.score >= 8
    const advice = strong ? adviceOf(e.article) : []
    const status = e.article.status ?? e.article.incident?.status ?? ''
    const alert = urgentTopic && e.article.section === 'news' && /ongoing|investigat/i.test(status)
    const state = alert ? 'alert' : strong ? 'verified' : 'observing'
    return {
      state,
      text: strong ? firstSentences(e.dek, 2) : 'Here’s what the archive has on that.',
      steps: has(q, /what should|what do|what to do|how do i/) ? advice.slice(0, 3).map((s) => firstSentences(s, 2)) : [],
      links: results.map((r) => linkOf(r.e)),
    }
  }

  const terms = contentTerms(query)
  const page = SITE_PAGES.find((p) => terms.some((t) => t.length > 3 && `${p.title} ${p.keys}`.toLowerCase().includes(t)))
  if (page) return { state: 'observing', text: page.dek, links: [{ title: page.title, href: page.href, kind: page.kind }] }

  return {
    state: 'observing',
    text: 'Nothing on the wire matches that. Try a company name, or browse the archive. If it’s a tip, the editor reads every note.',
    links: [
      { title: 'News', href: '/news/', kind: 'Section' },
      { title: 'Learn', href: '/learn/', kind: 'Section' },
      { title: CONTACT, href: `mailto:${CONTACT}`, kind: 'Email', external: true },
    ],
    noMatch: true,
  }
}

export const QUICK_PROMPTS = [
  'Latest breaches',
  'Michigan SIGMA outage',
  'I got breached — what should I do?',
  'Threat map',
  'Privacy guides',
]
