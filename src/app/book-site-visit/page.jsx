import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/book-site-visit');
export default function Page() {
  return <RoutedPage page="book-site-visit" />;
}
