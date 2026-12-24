import { createCmsClient } from '@bifrost-orbit-cms/sdk'

import { cmsSettings } from '../settings.mjs'

export const cms = createCmsClient(cmsSettings())

export async function draft(request, response) {
  const url = new URL(request.url ?? '/', 'http://localhost')
  const preview = process.env.CMS_PREVIEW_KEY ? await cms.checkPreview(request.headers['x-preview-token']) : { valid: false }
  const body = preview.valid
    ? { result: await cms.resolve({ path: url.searchParams.get('path') || '/', preview: true }), bridge: `${cms.origin}/bridge.js` }
    : { error: 'invalid_token' }
  response.writeHead(preview.valid ? 200 : 401, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  response.end(JSON.stringify(body))
}
