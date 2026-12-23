import React from 'react';
import PageHeader from '../components/ui/page-header';
import LocationSection from '../components/sections/location-section';
import FaqAccordion from '../components/sections/faq-accordion';
import { PROJECT_INFO } from '../data/artefino.data';

export default function LocationPage() {
  return (
    <div>
      <PageHeader
        eyebrow="ARTEFINO ROAD · NEAR ZYDUS CANCER HOSPITAL · THALTEJ"
        title="Location &"
        accent="Connectivity"
        subtitle={`Positioned just 1 km from Palladium Mall — surrounded by West Ahmedabad's premier medical centres, educational institutions, clubs, and shopping boulevards within 1 to 10 minutes.`}
        breadcrumbs={[{ label: 'Location & Connectivity' }]}
        actions={[
          { label: 'Watch Sample House', to: '/sample-house' },
          { label: 'Book Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Palladium Mall', value: 'Only 1 Km' },
          { label: 'Healthcare', value: 'Zydus · CIMS · SAL (2–5m)' },
          { label: 'Frontage', value: '12.00 Mt. Road · 25 Ft. Entry' },
          { label: 'Locality', value: 'Thaltej, Ahmedabad - 380059' },
        ]}
      />

      <LocationSection />
      <FaqAccordion />

      <div className="bg-canvas border-t border-line py-8">
        <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] text-muted">
          <span>Site Address: {PROJECT_INFO.address}</span>
          <a
            href={PROJECT_INFO.media.googleMapsShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal text-accent-soft hover:text-fg underline underline-offset-4 shrink-0"
          >
            Launch Google Maps Navigation ↗
          </a>
        </div>
      </div>
    </div>
  );
}
