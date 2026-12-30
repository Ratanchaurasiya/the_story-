import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/logs');
export default function Page() {
  return <RoutedPage page="logs" />;
}
