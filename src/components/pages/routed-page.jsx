'use client';

import AboutPage from '../../views/about-page';
import AmenitiesPage from '../../views/amenities-page';
import BookSiteVisitPage from '../../views/book-site-visit-page';
import ContactPage from '../../views/contact-page';
import FloorPlansPage from '../../views/floor-plans-page';
import GalleryPage from '../../views/gallery-page';
import HighlightsPage from '../../views/highlights-page';
import LocationPage from '../../views/location-page';
import LogsPage from '../../views/logs-page';
import PrivacyPolicyPage from '../../views/privacy-policy-page';
import ProjectOverviewPage from '../../views/project-overview-page';
import SampleHousePage from '../../views/sample-house-page';
import TermsPage from '../../views/terms-page';
import VideosPage from '../../views/videos-page';
import { useAppActions } from '../providers/client-shell';

const PAGES = {
  about: AboutPage,
  amenities: AmenitiesPage,
  'book-site-visit': BookSiteVisitPage,
  contact: ContactPage,
  'floor-plans': FloorPlansPage,
  gallery: GalleryPage,
  highlights: HighlightsPage,
  location: LocationPage,
  logs: LogsPage,
  'privacy-policy': PrivacyPolicyPage,
  'project-overview': ProjectOverviewPage,
  'sample-house': SampleHousePage,
  'terms-and-conditions': TermsPage,
  videos: VideosPage,
};

export default function RoutedPage({ page }) {
  const { openBrochure, showToast } = useAppActions();
  const Component = PAGES[page];
  if (!Component) return null;
  return <Component onOpenBrochure={openBrochure} onShowToast={showToast} />;
}
