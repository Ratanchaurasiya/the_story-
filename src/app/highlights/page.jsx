import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/highlights');
export default function Page() {
  return <RoutedPage page="highlights" />;
}
