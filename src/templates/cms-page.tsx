import type { CmsPage } from '@bifrost-orbit-cms/sdk'
import { graphql, type HeadProps, type PageProps } from 'gatsby'

import { CmsView } from '../components/cms-view'
import '../styles/site.css'

type Data = { cmsPage: { page: CmsPage } }

export default function CmsPageTemplate({ data, location }: PageProps<Data>) {
  return <CmsView path={location.pathname} page={data.cmsPage.page} />
}

export function Head({ data }: HeadProps<Data>) {
  const { page } = data.cmsPage
  return (
    <>
      <html lang={page.locale} />
      <title>{page.seo.title}</title>
      {page.seo.description ? <meta name="description" content={page.seo.description} /> : null}
      {page.seo.canonical ? <link rel="canonical" href={page.seo.canonical} /> : null}
    </>
  )
}

export const query = graphql`
  query CmsPageById($id: String!) {
    cmsPage(id: { eq: $id }) {
      page
    }
  }
`
