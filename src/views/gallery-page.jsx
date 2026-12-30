import React from 'react';
import PageHeader from '../components/ui/page-header';
import GallerySection from '../components/sections/gallery-section';
import BrochureSection from '../components/sections/brochure-section';

export default function GalleryPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="ARCHITECTURAL VISUALS · RENDERS & PODIUM STILLS"
        title="Visual"
        accent="Gallery"
        subtitle="Browse curated exterior perspectives, dusk elevation renders, courtyard lily ponds, swimming pool deck, clubhouse lounges, and walkthrough video thumbnails."
        breadcrumbs={[{ label: 'Gallery' }]}
        actions={[
          { label: 'Watch All Videos', to: '/videos' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
      />

      <GallerySection />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
