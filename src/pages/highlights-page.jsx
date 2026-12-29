import React from 'react';
import PageHeader from '../components/ui/page-header';
import HighlightsStats from '../components/sections/highlights-stats';
import AboutSection from '../components/sections/about-section';
import BrochureSection from '../components/sections/brochure-section';

export default function HighlightsPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="PURE RESIDENTIAL COMMUNITY · 26 EXCLUSIVE UNITS · NARANPURA"
        title="Project"
        accent="Highlights"
        subtitle="Only 2 units per floor, personal lift with personal foyer, lifetime free electricity, full-height glass windows, and 5 temples & Jain derasars in close vicinity."
        breadcrumbs={[{ label: 'Project Highlights' }]}
        actions={[
          { label: 'Explore Interior Spaces', to: '/sample-house' },
          { label: 'Floor Plans & Specs', to: '/floor-plans', variant: 'secondary' },
        ]}
      />

      <HighlightsStats />
      <AboutSection showIntro={false} showHighlightsBand showSpecsCards={false} />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
