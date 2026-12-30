import React from 'react';
import PageHeader from '../components/ui/page-header';
import GallerySection from '../components/sections/gallery-section';
import BrochureSection from '../components/sections/brochure-section';

export default function VideosPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="ARCHITECTURAL VISUALS & GUIDED WALKTHROUGH"
        title="Visual"
        accent="Showcase"
        subtitle="Explore THE STORIES | NARANPURA through our architectural renders, interior perspectives, and private on-site walkthroughs."
        breadcrumbs={[{ label: 'Visual Showcase' }]}
        actions={[
          { label: 'Explore Interior Spaces', to: '/sample-house' },
          { label: 'Book Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
      />

      <GallerySection />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
