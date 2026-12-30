import React from 'react';
import PageHeader from '../components/ui/page-header';
import SiteVisitSection from '../components/sections/site-visit-section';
import FaqAccordion from '../components/sections/faq-accordion';
import { PROJECT_INFO } from '../data/artefino.data';

export default function BookSiteVisitPage({ onShowToast }) {
  return (
    <div>
      <PageHeader
        eyebrow="PRIVATE TOUR SCHEDULING · NARANPURA, AHMEDABAD"
        title="Book a"
        accent="Site Visit"
        subtitle={`Reserve a private appointment to explore 3 BHK Palatial Living & 4 BHK Duplex Penthouses at ${PROJECT_INFO.address}.`}
        breadcrumbs={[{ label: 'Book Site Visit' }]}
        actions={[
          { label: 'View Floor Plans', to: '/floor-plans' },
          { label: 'View Naranpura Location', to: '/location', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Visiting Hours', value: 'Daily · By Appointment' },
          { label: 'Configurations', value: '3 BHK & 4 BHK Duplex' },
          { label: 'For Inquiries', value: PROJECT_INFO.contact.phoneDisplay },
          { label: 'Landmark', value: 'Nr. Veer Savarkar Complex' },
        ]}
      />

      <SiteVisitSection onShowToast={onShowToast} />
      <FaqAccordion />
    </div>
  );
}
