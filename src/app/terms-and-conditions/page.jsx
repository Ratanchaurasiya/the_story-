import RoutedPage from '../../components/pages/routed-page';
import { buildPageMetadata } from '../../config/routes.config';

export const metadata = buildPageMetadata('/terms-and-conditions');
export default function Page() {
  return <RoutedPage page="terms-and-conditions" />;
}
