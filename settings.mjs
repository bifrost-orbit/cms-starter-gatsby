import { existsSync } from 'node:fs'
import path from 'node:path'

const env = path.join(import.meta.dirname, '.env')
if (existsSync(env)) process.loadEnvFile(env)

export function cmsSettings() {
  return {
    baseUrl: process.env.CMS_API_URL,
    apiKey: process.env.CMS_PUBLIC_KEY,
    previewKey: process.env.CMS_PREVIEW_KEY,
    defaultRegion: process.env.CMS_DEFAULT_REGION,
  }
}
