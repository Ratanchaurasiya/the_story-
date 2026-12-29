import React from 'react';
import PageHeader from '../components/ui/page-header';
import LocationSection from '../components/sections/location-section';
import FaqAccordion from '../components/sections/faq-accordion';
import { PROJECT_INFO } from '../data/artefino.data';

export default function LocationPage() {
  return (
    <div>
      <PageHeader
        eyebrow="BESIDE SHREE NATVAR PUSHTI SADAN HAVELI · NR. VEER SAVARKAR SPORTS COMPLEX · NARANPURA"
        title="Location &"
        accent="Connectivity"
        subtitle="Positioned in Naranpura along a 12.0 Mt. wide T.R.P Road — surrounded by 5 temples & Jain derasars, top schools, banks, and rapid access to 132 Feet Ring Road & S.G. Highway."
        breadcrumbs={[{ label: 'Location & Connectivity' }]}
        actions={[
          { label: 'View Floor Plans', to: '/floor-plans' },
          { label: 'Book Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Sports Complex', value: 'Veer Savarkar (1m)' },
          { label: 'Spiritual', value: '5 Temples & Derasars' },
          { label: 'Frontage', value: '12.0 Mt. Wide T.R.P Rd' },
          { label: 'Locality', value: 'Naranpura, Ahmedabad - 380063' },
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
