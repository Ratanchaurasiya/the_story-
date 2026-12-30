import React from 'react';
import PageHeader from '../components/ui/page-header';
import FloorPlansSection from '../components/sections/floor-plans-section';
import AboutSection from '../components/sections/about-section';
import BrochureSection from '../components/sections/brochure-section';

export default function FloorPlansPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="OFFICIAL BROCHURE DRAWINGS · UNIT TYPES A, B & C"
        title="Floor Plans &"
        accent="Specifications"
        subtitle="Review every 4 BHK unit layout (Type A Blocks B–H, Type B Block A, Type C Block I), Podium Plan, Typical Floor, Ground Floor, Basement Parking, and engineering specifications."
        breadcrumbs={[{ label: 'Floor Plans & Specifications' }]}
        actions={[
          { label: 'Watch Sample House', to: '/sample-house' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: '4 BHK Types', value: 'Type A, B & C' },
          { label: 'Master Plan', value: 'Blocks A to I · 11 Storeys' },
          { label: 'Floor Density', value: 'Just 2 Homes / Lobby' },
          { label: 'Brands', value: 'Kohler · Kone · Schneider' },
        ]}
      />

      <FloorPlansSection onOpenBrochure={onOpenBrochure} />
      <AboutSection showIntro={false} showHighlightsBand={false} showSpecsCards />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
