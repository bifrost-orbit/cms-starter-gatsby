import type { HeadFC, PageProps } from 'gatsby'

import { CmsView } from '../components/cms-view'
import '../styles/site.css'

const notFound = (
  <>
    <h1>Page not found</h1>
    <p>The page you were looking for is not here.</p>
    <a href="/">Go to the home page</a>
  </>
)

export default function NotFound({ location }: PageProps) {
  return <CmsView path={location.pathname} page={null} fallback={notFound} />
}

export const Head: HeadFC = () => <title>Page not found</title>
