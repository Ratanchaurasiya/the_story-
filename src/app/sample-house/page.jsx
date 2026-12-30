import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/sample-house');
export default function Page() {
  return <RoutedPage page="sample-house" />;
}
