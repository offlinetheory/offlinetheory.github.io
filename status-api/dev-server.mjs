// Local development server for the API (no Vercel CLI needed):
//   STORE=memory IP_SALT=dev node dev-server.mjs   -> http://localhost:8787/api/...
// STORE=memory keeps data in this process only and is refused on Vercel.
import http from 'node:http'

const PORT = Number(process.env.PORT || 8787)
const routes = ['status', 'services', 'report', 'comments', 'flag', 'health', 'admin']
const mods = Object.fromEntries(await Promise.all(routes.map(async (r) => [r, await import('./api/' + r + '.js')])))

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:' + PORT)
  const name = url.pathname.replace(/^\/api\//, '').replace(/\/$/, '')
  const mod = mods[name]
  const fn = mod && mod[req.method]
  if (!fn) { res.writeHead(404, { 'content-type': 'application/json' }); return res.end('{"error":"Not found"}') }
  const chunks = []; for await (const c of req) chunks.push(c)
  const headers = new Headers()
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v)
  if (!headers.has('x-forwarded-for')) headers.set('x-forwarded-for', req.socket.remoteAddress || '127.0.0.1')
  const request = new Request(url, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) })
  const response = await fn(request)
  res.writeHead(response.status, Object.fromEntries(response.headers))
  res.end(Buffer.from(await response.arrayBuffer()))
}).listen(PORT, () => console.log('status-api dev server on http://localhost:' + PORT))
