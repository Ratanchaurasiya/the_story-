import HomeClient from '../components/pages/home-client';
import { buildPageMetadata } from '../config/routes.config';

export const metadata = buildPageMetadata('/');

export default function Page() {
  return <HomeClient />;
}
