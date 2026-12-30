import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/location');
export default function Page() {
  return <RoutedPage page="location" />;
}
