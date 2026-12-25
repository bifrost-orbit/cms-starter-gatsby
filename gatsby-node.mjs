import path from 'node:path'

export const createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql('{ allCmsPage { nodes { id path } } }')
  if (errors) return reporter.panic('Could not read the pages from CMS Orbit', errors)
  const component = path.resolve('src/templates/cms-page.tsx')
  for (const node of data.allCmsPage.nodes) {
    actions.createPage({ path: node.path, component, context: { id: node.id } })
  }
}
