import NotFoundPage from '../views/not-found-page';
import { buildPageMetadata } from '../config/routes.config';

export const metadata = buildPageMetadata('/404');

export default function NotFound() {
  return <NotFoundPage />;
}
