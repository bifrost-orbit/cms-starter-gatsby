import { draft } from './server/draft.mjs'
import { cmsSettings } from './settings.mjs'

const { baseUrl, apiKey, defaultRegion } = cmsSettings()
if (!baseUrl || !apiKey) throw new Error('Set CMS_API_URL and CMS_PUBLIC_KEY in .env first. See .env.example.')

const config = {
  siteMetadata: {
    title: 'CMS Orbit starter for Gatsby',
  },
  trailingSlash: 'never',
  jsxRuntime: 'automatic',
  plugins: [{ resolve: 'gatsby-source-cms-orbit', options: { baseUrl, apiKey, defaultRegion } }, 'gatsby-plugin-image'],
  developMiddleware(app) {
    app.get('/api/draft', (request, response) => draft(request, response).catch(() => response.status(502).json({ error: 'cms_unavailable' })))
  },
}

export default config
