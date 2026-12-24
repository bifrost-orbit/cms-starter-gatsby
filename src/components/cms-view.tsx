import type { CmsPage as CmsPageData } from '@bifrost-orbit-cms/sdk'
import { CmsLivePage, CmsPage } from '@bifrost-orbit-cms/sdk/react'
import type { ReactNode } from 'react'

import { registry } from '../cms/registry'
import { useDraft } from '../lib/preview'

export function CmsView({ path, page, fallback = null }: { path: string; page: CmsPageData | null; fallback?: ReactNode }) {
  const draft = useDraft(path)

  if (draft?.page) {
    return (
      <main>
        <title>{draft.page.seo.title}</title>
        <CmsLivePage page={draft.page} registry={registry} />
        <script async src={draft.bridge} />
      </main>
    )
  }
  return <main>{page ? <CmsPage page={page} registry={registry} /> : fallback}</main>
}
