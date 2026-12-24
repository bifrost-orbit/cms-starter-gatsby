import type { CmsPage, CmsResolution } from '@bifrost-orbit-cms/sdk'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'cms-preview-token'

export interface Draft {
  page: CmsPage | null
  bridge: string
}

function previewToken(): string | null {
  const token = new URLSearchParams(window.location.search).get('preview')
  if (token) sessionStorage.setItem(STORAGE_KEY, token)
  return sessionStorage.getItem(STORAGE_KEY)
}

async function readDraft(path: string, token: string): Promise<Draft | null> {
  const response = await fetch(`/api/draft?path=${encodeURIComponent(path)}`, { headers: { 'x-preview-token': token } })
  if (response.status === 401) {
    sessionStorage.removeItem(STORAGE_KEY)
    return null
  }
  if (!response.ok) return null
  const { result, bridge } = (await response.json()) as { result: CmsResolution; bridge: string }
  return { page: result.kind === 'page' ? result.page : null, bridge }
}

export function useDraft(path: string): Draft | null {
  const [draft, setDraft] = useState<Draft | null>(null)

  useEffect(() => {
    const token = previewToken()
    if (!token) return
    let current = true
    const load = () => readDraft(path, token).then((next) => current && setDraft(next))
    load()
    const refresh = () => document.visibilityState === 'visible' && load()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      current = false
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [path])

  return draft
}
