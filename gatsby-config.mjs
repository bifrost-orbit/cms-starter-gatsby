import { draft } from './server/draft.mjs'

const config = {
  siteMetadata: {
    title: 'CMS Orbit starter for Gatsby',
  },
  trailingSlash: 'never',
  jsxRuntime: 'automatic',
  developMiddleware(app) {
    app.get('/api/draft', (request, response) => draft(request, response).catch(() => response.status(502).json({ error: 'cms_unavailable' })))
  },
}

export default config
