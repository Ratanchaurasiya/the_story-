import React from 'react';
import PageHeader from '../components/ui/page-header';
import AboutSection from '../components/sections/about-section';
import FaqAccordion from '../components/sections/faq-accordion';
import BrochureSection from '../components/sections/brochure-section';
import { PROJECT_INFO } from '../data/artefino.data';

export default function AboutPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow={`A PROJECT BY ${PROJECT_INFO.developer} · NIRVANAA CORP · MONARCH · ADVAITYA`}
        title="About"
        accent="THE STORIES"
        subtitle={PROJECT_INFO.sellingProposition}
        breadcrumbs={[{ label: 'About Us' }]}
        actions={[
          { label: 'Project Overview', to: '/project-overview' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Project By', value: PROJECT_INFO.developer },
          { label: 'Endorsed By', value: 'Urvashi Rautela' },
          { label: 'Exclusivity', value: '26 Units · 2 / Floor' },
          { label: 'Gujarat RERA', value: PROJECT_INFO.reraNumber },
        ]}
      />

      <AboutSection showIntro showHighlightsBand={false} showSpecsCards={false} />
      <FaqAccordion />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
