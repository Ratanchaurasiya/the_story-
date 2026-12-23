import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { scrollToTarget } from '../utils/smooth-scroll';
import HomePage from '../pages/home-page';
import AboutPage from '../pages/about-page';
import ProjectOverviewPage from '../pages/project-overview-page';
import HighlightsPage from '../pages/highlights-page';
import SampleHousePage from '../pages/sample-house-page';
import FloorPlansPage from '../pages/floor-plans-page';
import AmenitiesPage from '../pages/amenities-page';
import LocationPage from '../pages/location-page';
import GalleryPage from '../pages/gallery-page';
import VideosPage from '../pages/videos-page';
import ContactPage from '../pages/contact-page';
import BookSiteVisitPage from '../pages/book-site-visit-page';
import PrivacyPolicyPage from '../pages/privacy-policy-page';
import TermsPage from '../pages/terms-page';
import LogsPage from '../pages/logs-page';
import NotFoundPage from '../pages/not-found-page';

const CURTAIN_EASE = [0.65, 0, 0.35, 1];

function settleScroll() {
  const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
  scrollToTarget(target || 0, { immediate: true });
}

export default function AppRouter({ onOpenBrochure, onShowToast }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={settleScroll}>
      <motion.div key={location.pathname}>
        {/* Ink curtain: rises over the old page, lifts off the new one */}
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[180] bg-ink pointer-events-none motion-reduce:hidden"
          initial={{ scaleY: 1, originY: 0 }}
          animate={{ scaleY: 0, originY: 0, transition: { duration: 0.6, delay: 0.05, ease: CURTAIN_EASE } }}
          exit={{ scaleY: 1, originY: 1, transition: { duration: 0.42, originY: { duration: 0 }, ease: CURTAIN_EASE } }}
        />
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenBrochure={onOpenBrochure} onShowToast={onShowToast} />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/overview" element={<Navigate to="/project-overview" replace />} />
          <Route path="/about" element={<AboutPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/project-overview" element={<ProjectOverviewPage />} />
          <Route path="/highlights" element={<HighlightsPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/sample-house" element={<SampleHousePage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/floor-plans" element={<FloorPlansPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/amenities" element={<AmenitiesPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/gallery" element={<GalleryPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/videos" element={<VideosPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/contact" element={<ContactPage onOpenBrochure={onOpenBrochure} onShowToast={onShowToast} />} />
          <Route path="/book-site-visit" element={<BookSiteVisitPage onShowToast={onShowToast} />} />
          <Route path="/enquiry" element={<Navigate to="/book-site-visit" replace />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/logs" element={<LogsPage onShowToast={onShowToast} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
