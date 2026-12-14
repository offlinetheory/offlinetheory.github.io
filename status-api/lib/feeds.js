// Fetch each service's official public status feed and normalize it into
// one shape. Nothing here is estimated: every field comes from the provider's
// own feed, and a feed that cannot be read is reported as "unknown".

const UA = 'OfflineTheoryStatus/1.0 (+https://offlinetheory.github.io/status/)'
const LEVEL_RANK = { operational: 0, maintenance: 1, degraded: 2, partial: 3, major: 4, unknown: -1 }

export function worstLevel(levels) {
  let worst = 'operational'
  for (const l of levels) if ((LEVEL_RANK[l] ?? -1) > LEVEL_RANK[worst]) worst = l
  return worst
}

async function fetchText(url, accept = '*/*') {
  const res = await fetch(url, {
    headers: { 'user-agent': UA, accept },
    signal: AbortSignal.timeout(9000),
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(url + ' returned ' + res.status)
  return res.text()
}
const fetchJson = async (url) => JSON.parse(await fetchText(url, 'application/json'))

export function stripHtml(s) {
  return String(s ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|h\d)>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim()
}
const clip = (s, n = 600) => { const t = stripHtml(s); return t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t }
const xmlDecode = (s) => String(s ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
const tag = (xml, name) => { const m = xml.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>')); return m ? xmlDecode(m[1]).trim() : '' }
const tags = (xml, name) => [...xml.matchAll(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'g'))].map((m) => xmlDecode(m[1]).trim())
const iso = (d) => { const t = Date.parse(d); return Number.isFinite(t) ? new Date(t).toISOString() : null }

// ---- Atlassian Statuspage (summary.json + incidents.json) ----
const SP_COMPONENT = { operational: 'operational', degraded_performance: 'degraded', partial_outage: 'partial', major_outage: 'major', under_maintenance: 'maintenance' }
const SP_INDICATOR = { none: 'operational', minor: 'degraded', major: 'partial', critical: 'major', maintenance: 'maintenance' }
const SP_IMPACT = { none: 'operational', minor: 'degraded', major: 'partial', critical: 'major', maintenance: 'maintenance' }

async function statuspage(feed) {
  const [summary, inc] = await Promise.all([
    fetchJson(feed.base + '/api/v2/summary.json'),
    fetchJson(feed.base + '/api/v2/incidents.json').catch(() => null),
  ])
  const all = summary.components || []
  // Top-level components only; skip placeholder rows such as "Visit … for more information".
  let comps = all.filter((c) => !c.group_id && !/^visit\s/i.test(c.name))
  if (feed.groupsOnly) comps = comps.filter((c) => c.group)
  const components = comps.slice(0, 40).map((c) => ({ name: c.name, level: SP_COMPONENT[c.status] || 'unknown' }))
  // Active incidents from the summary come first, then the recent history.
  const seen = new Set()
  const merged = [...(summary.incidents || []), ...(inc?.incidents || [])].filter((i) => !seen.has(i.id) && seen.add(i.id))
  const incidents = merged.slice(0, 15).map((i) => ({
    id: i.id,
    title: i.name,
    status: i.status,
    level: i.status === 'resolved' || i.status === 'postmortem' ? 'operational' : (SP_IMPACT[i.impact] || 'degraded'),
    impact: SP_IMPACT[i.impact] || 'unknown',
    startedAt: iso(i.started_at || i.created_at),
    resolvedAt: iso(i.resolved_at),
    url: i.shortlink || feed.base,
    update: clip(i.incident_updates?.[0]?.body),
  }))
  const maint = (summary.scheduled_maintenances || []).filter((m) => m.status === 'in_progress')
  const active = (summary.incidents || []).length
  let level = SP_INDICATOR[summary.status?.indicator] || 'unknown'
  if (level === 'operational' && maint.length) level = 'maintenance'
  return { level, label: summary.status?.description || '', components, incidents, activeIncidents: active, activeMaintenance: maint.length }
}

// ---- Hund (Bitwarden): overall state from the page, history from Atom ----
async function hund(feed) {
  const [html, atom] = await Promise.all([fetchText(feed.url, 'text/html'), fetchText(feed.atom, 'application/atom+xml').catch(() => '')])
  const text = stripHtml(html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, ''))
  let level = 'unknown', label = ''
  const m = text.match(/(Operating Normally|Degraded Performance|Degraded|Partial Outage|Major Outage|Outage|Under Maintenance|Maintenance)/i)
  if (m) {
    label = m[1]
    const l = m[1].toLowerCase()
    level = l.includes('normal') ? 'operational' : l.includes('maint') ? 'maintenance' : l.includes('major') || l === 'outage' ? 'major' : l.includes('partial') ? 'partial' : 'degraded'
  }
  const entries = atom.split('<entry>').slice(1).map((e) => e.split('</entry>')[0])
  const incidents = entries.slice(0, 15).map((e) => {
    const title = tag(e, 'title')
    const ended = /^\[(Ended|Resolved|Completed)\]/i.test(title)
    const notice = /^\[(Information|Informational|Notice|Announcement)\]/i.test(title)
    const href = (e.match(/<link[^>]*href="([^"]+)"/) || [])[1]
    return {
      id: tag(e, 'id'),
      title: title.replace(/^\[[^\]]+\]\s*/, ''),
      status: (title.match(/^\[([^\]]+)\]/) || [])[1]?.toLowerCase() || 'update',
      level: ended || notice ? 'operational' : /maint/i.test(title) ? 'maintenance' : 'degraded',
      kind: notice ? 'notice' : /maint/i.test(title) ? 'maintenance' : 'incident',
      impact: /maint/i.test(title) ? 'maintenance' : 'unknown',
      startedAt: iso(tag(e, 'published')),
      resolvedAt: ended ? iso(tag(e, 'updated')) : null,
      url: href || feed.url,
      update: clip(tag(e, 'content')),
    }
  })
  return { level, label, components: [], incidents, activeIncidents: incidents.filter((i) => i.level !== 'operational' && i.level !== 'maintenance').length }
}

// ---- Better Stack (NordVPN) index.json ----
const BS = { operational: 'operational', degraded: 'degraded', downtime: 'major', maintenance: 'maintenance' }
async function betterstack(feed) {
  const j = await fetchJson(feed.url)
  const inc = j.included || []
  const components = inc.filter((x) => x.type === 'status_page_resource').slice(0, 40)
    .map((x) => ({ name: x.attributes.public_name || x.attributes.resource_name || 'Service', level: BS[x.attributes.status] || 'unknown' }))
  const reports = inc.filter((x) => x.type === 'status_report')
  const incidents = reports.slice(0, 15).map((r) => ({
    id: r.id,
    title: r.attributes.title,
    status: r.attributes.aggregate_state || '',
    level: r.attributes.ends_at || r.attributes.aggregate_state === 'resolved' ? 'operational' : (BS[r.attributes.aggregate_state] || 'degraded'),
    impact: BS[r.attributes.aggregate_state] || 'unknown',
    startedAt: iso(r.attributes.starts_at),
    resolvedAt: iso(r.attributes.ends_at),
    url: feed.url.replace(/index\.json$/, ''),
    update: '',
  }))
  const level = BS[j.data?.attributes?.aggregate_state] || 'unknown'
  return { level, label: j.data?.attributes?.aggregate_state || '', components, incidents, activeIncidents: incidents.filter((i) => i.level !== 'operational').length }
}

// ---- Microsoft 365 consumer ----
const M365 = (s) => /operational|resolved|restored/i.test(s) ? 'operational' : /degrad|advisory/i.test(s) ? 'degraded' : /interrupt|outage/i.test(s) ? 'major' : /investigat|restoring|extended/i.test(s) ? 'degraded' : 'unknown'
async function m365(feed) {
  const rows = await fetchJson(feed.url)
  const components = rows.map((r) => ({ name: r.ServiceDisplayName, level: M365(r.Status || '') }))
  const incidents = rows.filter((r) => r.Title).map((r) => ({
    id: r.Id || r.ServiceWorkloadName,
    title: r.Title,
    status: r.Status,
    level: M365(r.Status || ''),
    impact: M365(r.Status || ''),
    startedAt: iso(r.AuthoredDateTime) && !String(r.AuthoredDateTime).startsWith('0001') ? iso(r.AuthoredDateTime) : null,
    resolvedAt: null,
    url: 'https://status.cloud.microsoft/',
    update: clip(r.Message),
  }))
  const level = worstLevel(components.map((c) => c.level))
  return { level, label: level === 'operational' ? 'All listed services operational' : 'Some services report issues', components, incidents, activeIncidents: incidents.filter((i) => i.level !== 'operational').length }
}

// ---- Azure RSS: lists active, widespread incidents only ----
async function azure(feed) {
  const xml = await fetchText(feed.url, 'application/rss+xml')
  const items = xml.split('<item>').slice(1).map((e) => e.split('</item>')[0])
  const incidents = items.slice(0, 15).map((e) => ({
    id: tag(e, 'guid'),
    title: tag(e, 'title'),
    status: 'active',
    level: 'partial',
    impact: 'partial',
    startedAt: iso(tag(e, 'pubDate')),
    resolvedAt: null,
    url: tag(e, 'link') || feed.url,
    update: clip(tag(e, 'description')),
    affected: tags(e, 'category').slice(0, 20),
  }))
  const level = incidents.length ? 'partial' : 'operational'
  return { level, label: incidents.length ? 'Active incident listed' : 'No active incidents listed', components: [], incidents, activeIncidents: incidents.length }
}

// ---- Google (Workspace and Cloud share the same incidents.json format) ----
const G_SEV = { low: 'degraded', medium: 'partial', high: 'major' }
async function google(feed) {
  const rows = await fetchJson(feed.url)
  const sorted = rows.slice().sort((a, b) => Date.parse(b.begin) - Date.parse(a.begin))
  const incidents = sorted.slice(0, 15).map((r) => ({
    id: r.id,
    title: (stripHtml(r.external_desc).split('\n').find((l) => l && !/^\*\*?title/i.test(l)) || r.service_name || 'Incident').replace(/\*\*/g, '').slice(0, 200),
    status: r.end ? 'resolved' : (r.most_recent_update?.status || 'ongoing').toLowerCase(),
    level: r.end ? 'operational' : (G_SEV[r.severity] || 'degraded'),
    impact: G_SEV[r.severity] || 'unknown',
    startedAt: iso(r.begin),
    resolvedAt: iso(r.end),
    url: r.uri ? new URL(r.uri, feed.url).toString() : feed.url,
    update: clip((r.most_recent_update?.text || '').replace(/\*\*/g, '')),
    affected: (r.affected_products || []).map((p) => p.title).slice(0, 20),
  }))
  const open = incidents.filter((i) => !i.resolvedAt)
  const level = open.length ? worstLevel(open.map((i) => i.level)) : 'operational'
  return { level, label: open.length ? open.length + ' open incident' + (open.length > 1 ? 's' : '') : 'No open incidents', components: [], incidents, activeIncidents: open.length }
}

// ---- Slack ----
const SL = { outage: 'major', incident: 'partial', notice: 'operational', maintenance: 'maintenance' }
async function slack(feed) {
  const [cur, hist] = await Promise.all([fetchJson(feed.current), fetchJson(feed.history).catch(() => [])])
  const active = cur.active_incidents || []
  const toInc = (i) => ({
    id: String(i.id),
    title: i.title,
    status: i.status,
    level: i.status === 'resolved' || i.status === 'ok' ? 'operational' : (SL[i.type] ?? 'degraded'),
    impact: SL[i.type] ?? 'unknown',
    startedAt: iso(i.date_created),
    resolvedAt: i.status === 'resolved' ? iso(i.date_updated) : null,
    url: i.url || 'https://slack-status.com/',
    update: clip(i.notes?.[0]?.body),
    kind: i.type,
  })
  const level = active.length ? worstLevel(active.map(toInc).map((i) => i.level)) : 'operational'
  const incidents = (Array.isArray(hist) ? hist : []).slice(0, 15).map(toInc)
  const real = active.filter((i) => i.type !== 'notice')
  return { level, label: real.length ? real.length + ' active incident' + (real.length > 1 ? 's' : '') : active.length ? 'No incidents; ' + active.length + ' notice posted' : 'No issues reported', components: [], incidents, activeIncidents: active.filter((i) => i.type !== 'notice').length }
}

const KINDS = { statuspage, hund, betterstack, m365, azure, google, slack }

/** Fetch and normalize one service's official status. Never throws. */
export async function fetchOfficial(service) {
  const fetchedAt = new Date().toISOString()
  try {
    const fn = KINDS[service.feed.kind]
    if (!fn) throw new Error('No reader for ' + service.feed.kind)
    const r = await fn(service.feed)
    if (r.level === 'maintenance' && /operational/i.test(r.label)) r.label = 'Maintenance in progress'
    return { ok: true, fetchedAt, source: service.statusUrl, ...r }
  } catch (e) {
    return { ok: false, fetchedAt, source: service.statusUrl, level: 'unknown', label: 'Official status could not be read', components: [], incidents: [], activeIncidents: 0, error: String(e.message || e).slice(0, 200) }
  }
}
