import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/privacy-policy');
export default function Page() {
  return <RoutedPage page="privacy-policy" />;
}
