import { readFileSync, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import sirv from 'sirv'

import { cms, draft } from './draft.mjs'

const root = path.resolve(import.meta.dirname, '..', 'public')
const indexable = process.env.SITE_INDEXABLE === 'true'
const notFoundPage = existsSync(path.join(root, '404.html')) ? readFileSync(path.join(root, '404.html'), 'utf8') : 'Page not found'
const REVALIDATE = 'public, max-age=0, must-revalidate'

const assets = sirv(root, {
  etag: true,
  dotfiles: false,
  setHeaders(response, pathname) {
    const hashed = pathname.startsWith('/static/') || /-[0-9a-f]{8,}\.(js|css)$/.test(pathname)
    response.setHeader('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : REVALIDATE)
  },
})

function send(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  response.end(JSON.stringify(body))
}

async function missing(response, url) {
  const result = await cms.resolve({ path: url.pathname }).catch(() => ({ kind: 'notFound' }))
  if (result.kind === 'redirect') {
    response.writeHead(result.status, { Location: `${result.to}${url.search}`, 'Cache-Control': 'public, max-age=300' })
    return response.end()
  }
  response.writeHead(result.kind === 'gone' ? 410 : 404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': REVALIDATE })
  response.end(notFoundPage)
}

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  if (!indexable) response.setHeader('X-Robots-Tag', 'noindex, nofollow')
  try {
    if (request.method === 'GET' && url.pathname === '/api/draft') return await draft(request, response)
    if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
      response.writeHead(308, { Location: `${url.pathname.replace(/\/+$/, '')}${url.search}` })
      return response.end()
    }
    assets(request, response, () => missing(response, url))
  } catch (error) {
    console.error(error)
    send(response, 502, { error: 'cms_unavailable' })
  }
}).listen(Number(process.env.PORT ?? 8000), () => console.log(`Serving the website on http://localhost:${process.env.PORT ?? 8000}`))
