import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/gallery');
export default function Page() {
  return <RoutedPage page="gallery" />;
}
