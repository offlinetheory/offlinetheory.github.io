#!/usr/bin/env node
/**
 * IndexNow: tell Bing (and other IndexNow search engines) which pages are
 * new or changed, right after a deploy, instead of waiting for a recrawl.
 *
 * Two steps, run by .github/workflows/deploy.yml on main only:
 *
 *   1. Before deploy (build job), list the pages that changed:
 *        node scripts/ping-indexnow.mjs list --sitemap dist/sitemap.xml --out indexnow-urls.txt
 *      It compares the new dist/sitemap.xml with the sitemap that is live
 *      right now (the previous deploy). A page is listed when it is new or
 *      its <lastmod> changed. Add --all to list every page (one-time full
 *      submission).
 *
 *   2. After deploy succeeds (indexnow job), send the list:
 *        node scripts/ping-indexnow.mjs ping --urls indexnow-urls.txt
 *      It first checks that the key file is live on the site, then POSTs
 *      the list to https://api.indexnow.org/indexnow.
 *
 * Fails softly: any network or API problem is logged as a warning and the
 * script still exits 0, so IndexNow can never break or block a site deploy.
 * Use --dry-run to print what would be sent without sending anything.
 */
import fs from 'node:fs'
import path from 'node:path'

const ENDPOINT = 'https://api.indexnow.org/indexnow'
const SITE = (process.env.INDEXNOW_SITE_URL || 'https://offlinetheory.github.io').replace(/\/$/, '')
const MAX_URLS = 10000 // IndexNow's per-request limit

const args = process.argv.slice(2)
const cmd = args[0]
const flag = (name) => args.includes(`--${name}`)
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback
}
const warn = (msg) => console.log(`::warning title=IndexNow::${msg}`)

/** The key is the name (and content) of the single 32-character hex .txt file in public/. */
export function findKey(publicDir = path.resolve('public')) {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim()
  const files = fs.readdirSync(publicDir).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  if (files.length !== 1) throw new Error(`expected one IndexNow key file in ${publicDir}, found ${files.length}`)
  const key = files[0].slice(0, -4)
  const content = fs.readFileSync(path.join(publicDir, files[0]), 'utf8').trim()
  if (content !== key) throw new Error(`key file ${files[0]} must contain exactly its own key`)
  return key
}

/** Parse <url><loc>…</loc><lastmod>…</lastmod></url> entries into Map(loc -> lastmod). */
export function parseSitemap(xml) {
  const out = new Map()
  for (const m of String(xml).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(m[1])?.[1]?.trim()
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(m[1])?.[1]?.trim() || ''
    if (loc) out.set(loc, lastmod)
  }
  return out
}

/** Pages that are new, or whose lastmod changed, in `next` compared with `prev`. */
export function changedUrls(prev, next) {
  const urls = []
  for (const [loc, lastmod] of next) {
    if (!prev.has(loc) || prev.get(loc) !== lastmod) urls.push(loc)
  }
  return urls
}

async function fetchText(url, ms = 15000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms), headers: { 'cache-control': 'no-cache' } })
  if (!res.ok) throw new Error(`${url} answered ${res.status}`)
  return res.text()
}

async function list() {
  const sitemapPath = opt('sitemap', 'dist/sitemap.xml')
  const outPath = opt('out', 'indexnow-urls.txt')
  const next = parseSitemap(fs.readFileSync(sitemapPath, 'utf8'))
  let urls
  if (flag('all')) {
    urls = [...next.keys()]
    console.log(`IndexNow: full submission requested, listing all ${urls.length} pages.`)
  } else {
    let prev
    try {
      prev = parseSitemap(await fetchText(`${SITE}/sitemap.xml?ts=${Date.now()}`))
    } catch (e) {
      warn(`could not read the live sitemap (${e.message}); nothing will be sent this time.`)
      fs.writeFileSync(outPath, '')
      return
    }
    urls = changedUrls(prev, next)
    console.log(`IndexNow: ${urls.length} new or changed page(s) out of ${next.size}.`)
  }
  urls = urls.filter((u) => u.startsWith(`${SITE}/`)).slice(0, MAX_URLS)
  for (const u of urls) console.log(`  ${u}`)
  fs.writeFileSync(outPath, urls.join('\n') + (urls.length ? '\n' : ''))
}

async function ping() {
  const urlsPath = opt('urls', 'indexnow-urls.txt')
  const urls = fs.existsSync(urlsPath)
    ? fs.readFileSync(urlsPath, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean)
    : []
  if (!urls.length) {
    console.log('IndexNow: no new or changed pages, nothing to send.')
    return
  }
  const key = findKey()
  const keyLocation = `${SITE}/${key}.txt`
  const body = { host: new URL(SITE).host, key, keyLocation, urlList: urls.slice(0, MAX_URLS) }
  if (flag('dry-run')) {
    console.log(`IndexNow (dry run): would POST ${body.urlList.length} URL(s) to ${ENDPOINT}`)
    console.log(JSON.stringify(body, null, 2))
    return
  }
  // The search engine fetches the key file to confirm ownership, so make sure
  // the new deploy is serving it first. GitHub Pages can take a moment.
  let live = false
  for (let attempt = 1; attempt <= 6 && !live; attempt++) {
    try {
      live = (await fetchText(`${keyLocation}?ts=${Date.now()}`)).trim() === key
    } catch {
      live = false
    }
    if (!live) await new Promise((r) => setTimeout(r, 10000))
  }
  if (!live) {
    warn(`key file ${keyLocation} is not live yet; skipping this notice. The pages will still be found through the sitemap.`)
    return
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20000),
    })
    // 200 OK and 202 Accepted both mean the list was received.
    if (res.status === 200 || res.status === 202) {
      console.log(`IndexNow: sent ${body.urlList.length} URL(s), answer ${res.status}.`)
    } else {
      warn(`IndexNow answered ${res.status} ${(await res.text()).slice(0, 200)}`)
    }
  } catch (e) {
    warn(`IndexNow request failed (${e.message}).`)
  }
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const run = cmd === 'list' ? list : cmd === 'ping' ? ping : null
  if (!run) {
    console.log('Usage: ping-indexnow.mjs list [--sitemap dist/sitemap.xml] [--out file] [--all]\n       ping-indexnow.mjs ping [--urls file] [--dry-run]')
    process.exit(flag('strict') ? 1 : 0)
  }
  run().catch((e) => {
    warn(`unexpected error (${e.message}); deploy is not affected.`)
    process.exit(flag('strict') ? 1 : 0)
  })
}
