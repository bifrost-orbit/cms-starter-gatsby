import path from 'node:path'
import { createCmsClient } from '@bifrost-orbit-cms/sdk'

import { cmsSettings } from './settings.mjs'

const CONCURRENCY = 6

async function inBatches(items, work) {
  const results = []
  for (let start = 0; start < items.length; start += CONCURRENCY) {
    results.push(...(await Promise.all(items.slice(start, start + CONCURRENCY).map(work))))
  }
  return results
}

async function publishedPaths(cms) {
  const schema = await cms.getSchema()
  const paths = new Set()
  for (const type of schema.contentTypes.filter((entry) => !entry.isGlobal)) {
    for (let page = 1; ; page += 1) {
      const list = await cms.list({ type: type.key, page, perPage: 100 })
      for (const item of list.items) if (item.url) paths.add(item.url)
      if (!list.hasMore) break
    }
  }
  return [...paths]
}

export const onPreInit = ({ reporter }) => {
  const { baseUrl, apiKey } = cmsSettings()
  if (!baseUrl || !apiKey) reporter.panic('Set CMS_API_URL and CMS_PUBLIC_KEY in .env first. See .env.example.')
}

export const createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type CmsPage implements Node @dontInfer {
      path: String!
      page: JSON!
    }
  `)
}

export const sourceNodes = async ({ actions, createNodeId, createContentDigest, reporter }) => {
  const { baseUrl, apiKey, defaultRegion } = cmsSettings()
  const cms = createCmsClient({ baseUrl, apiKey, defaultRegion })
  const started = Date.now()
  const paths = await publishedPaths(cms)
  const pages = await inBatches(paths, async (url) => {
    const result = await cms.resolve({ path: url })
    return result.kind === 'page' ? result.page : null
  })
  for (const page of pages) {
    if (!page) continue
    actions.createNode({
      path: page.url,
      page,
      id: createNodeId(`cms-page-${page.locale}-${page.url}`),
      internal: { type: 'CmsPage', contentDigest: createContentDigest(page) },
    })
  }
  reporter.info(`Loaded ${pages.filter(Boolean).length} pages from CMS Orbit in ${Date.now() - started} ms`)
}

export const createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql('{ allCmsPage { nodes { id path } } }')
  if (errors) return reporter.panic('Could not read the pages from CMS Orbit', errors)
  const component = path.resolve('src/templates/cms-page.tsx')
  for (const node of data.allCmsPage.nodes) {
    actions.createPage({ path: node.path, component, context: { id: node.id } })
  }
}
