import React from 'react';
import PageHeader from '../components/ui/page-header';
import LifestyleSection from '../components/sections/lifestyle-section';
import BrochureSection from '../components/sections/brochure-section';

export default function AmenitiesPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="PURE RESIDENTIAL LIVING · PERSONAL LIFT FOYERS · NARANPURA"
        title="Amenities &"
        accent="Lifestyle"
        subtitle="Thoughtfully curated ground-floor recreation, personal lift foyers, lifetime free electricity, and serene rooftop spaces for 26 exclusive families."
        breadcrumbs={[{ label: 'Amenities' }]}
        actions={[
          { label: 'View Floor Plans', to: '/floor-plans' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Indoor Game Hall', value: "32'-0\" × 24'-8\"" },
          { label: 'Fitness Gym', value: "32'-0\" × 24'-8\"" },
          { label: 'Personal Foyer', value: "11'-0\" × 10'-0\"" },
          { label: 'Energy Benefit', value: 'Lifetime Free Power' },
        ]}
      />

      <LifestyleSection />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
