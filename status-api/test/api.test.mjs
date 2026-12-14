// Run with: npm test (uses the in-memory store; no network writes).
import { test } from 'node:test'
import assert from 'node:assert/strict'
process.env.STORE = 'memory'
process.env.IP_SALT = 'test-salt'
delete process.env.VERCEL

const { verdict } = await import('../lib/crowd.js')
const { checkText, cleanText } = await import('../lib/moderation.js')
const report = await import('../api/report.js')
const comments = await import('../api/comments.js')
const flag = await import('../api/flag.js')
const { crowdDetail } = await import('../lib/crowd.js')

const ORIGIN = 'https://offlinetheory.github.io'
const req = (path, body, ip = '203.0.113.1', origin = ORIGIN) => new Request('http://x/api/' + path, {
  method: body ? 'POST' : 'GET',
  headers: { 'content-type': 'application/json', origin, 'x-forwarded-for': ip },
  body: body ? JSON.stringify(body) : undefined,
})

test('verdict: official status drives down/problems', () => {
  assert.equal(verdict({ level: 'major' }, null).state, 'down')
  assert.equal(verdict({ level: 'partial' }, null).state, 'problems')
  assert.equal(verdict({ level: 'operational' }, null).state, 'up')
  assert.equal(verdict({ level: 'unknown' }, null).state, 'unknown')
})

test('verdict: crowd spike needs enough history, minimum count and ratio', () => {
  const op = { level: 'operational' }
  assert.equal(verdict(op, { lastHour: 50, baselinePerHour: 1, historyHours: 5, enoughHistory: false }).state, 'up')
  assert.equal(verdict(op, { lastHour: 9, baselinePerHour: 0, historyHours: 48, enoughHistory: true }).state, 'up')
  assert.equal(verdict(op, { lastHour: 12, baselinePerHour: 5, historyHours: 48, enoughHistory: true }).state, 'up')
  assert.equal(verdict(op, { lastHour: 15, baselinePerHour: 2, historyHours: 48, enoughHistory: true }).state, 'reports')
})

test('moderation rejects links, emails and profanity; strips HTML', () => {
  assert.ok(checkText('see https://evil.example'))
  assert.ok(checkText('go to evil.com now'))
  assert.ok(checkText('mail me a@b.co'))
  assert.ok(checkText('this is sh1t'))
  assert.equal(checkText('Login works again for me'), null)
  assert.equal(cleanText('<b>hi</b><script>x<\/script> there', 100), 'hix there')
})

test('report: validation, origin and per-IP rate limit', async () => {
  assert.equal((await report.POST(req('report', { service: 'nope', category: 'login' }))).status, 400)
  assert.equal((await report.POST(req('report', { service: 'github', category: 'bad' }))).status, 400)
  assert.equal((await report.POST(req('report', { service: 'github', category: 'login' }, '1.1.1.1', 'https://evil.example'))).status, 403)
  const ok = await report.POST(req('report', { service: 'github', category: 'login' }))
  assert.equal(ok.status, 200)
  assert.equal((await ok.json()).lastHour, 1)
  assert.equal((await report.POST(req('report', { service: 'github', category: 'login' }))).status, 429)
  assert.equal((await report.POST(req('report', { service: 'github', category: 'sync' }, '203.0.113.2'))).status, 200)
  const d = await crowdDetail('github')
  assert.equal(d.lastHour, 2)
  assert.equal(d.series.length, 48)
  assert.equal(d.series.at(-1).count, 2)
  assert.deepEqual(d.categories, { login: 1, sync: 1 })
})

test('comments: post, limits, flag-to-hide', async () => {
  const bad = await comments.POST(req('comments', { service: 'slack', text: 'visit www.spam.biz' }))
  assert.equal(bad.status, 422)
  const r = await comments.POST(req('comments', { service: 'slack', name: '<i>Sam</i>', text: 'Messages are not sending for me' }))
  assert.equal(r.status, 201)
  const { comment } = await r.json()
  assert.equal(comment.name, 'Sam')
  let list = await (await comments.GET(req('comments?service=slack'))).json()
  assert.equal(list.comments.length, 1)
  for (const ip of ['10.0.0.1', '10.0.0.1', '10.0.0.2', '10.0.0.3']) await flag.POST(req('flag', { service: 'slack', id: comment.id }, ip))
  list = await (await comments.GET(req('comments?service=slack'))).json()
  assert.equal(list.comments.length, 0, 'hidden after 3 distinct flags')
  for (let i = 0; i < 3; i++) await comments.POST(req('comments', { service: 'zoom', text: 'comment number ' + i }, '198.51.100.9'))
  assert.equal((await comments.POST(req('comments', { service: 'zoom', text: 'one too many' }, '198.51.100.9'))).status, 429)
})
