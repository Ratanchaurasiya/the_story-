import PageShell from '../components/PageShell';
import { banner, buildMetadata, ctaBand } from '../lib/site';

const PAGE = '404.html';
const TITLE = 'Page not found | The Stories';
const DESC = 'This page could not be found.';

export const metadata = buildMetadata(PAGE, TITLE, DESC, 'noindex, follow');

export default function NotFoundPage() {
  const body = banner('Page not found', 'The page you are looking for has moved. Explore our floor plans, HTML sitemap, or get in touch.', 'the-stories-exterior-dusk', 'Not found') + ctaBand();
  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} sd={false} />;
}
