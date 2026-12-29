import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/ui/page-header';
import BrochureSection from '../components/sections/brochure-section';
import { MotionCard } from '../components/ui/motion-primitives';
import { LIFESTYLE_PILLARS, PROJECT_INFO } from '../data/artefino.data';

const SAMPLE_SPACES = [
  {
    title: 'Drawing Room & Pooja Alcove',
    detail: '11\'-0" × 18\'-0" drawing room paired with a 7\'-3" × 14\'-3" dining axis and dedicated pooja space.',
  },
  {
    title: 'L-Shape Kitchen & Wash Yard',
    detail: '10\'-0" × 13\'-0" ergonomic L-shape kitchen with granite platform, SS sink, and 6\'-6" × 7\'-5" wash yard.',
  },
  {
    title: 'Wide Balcony & Standing Balconies',
    detail: '11\'-0" × 5\'-0" drawing-room balcony plus standing balconies attached to every bedroom.',
  },
  {
    title: 'Personal Lift & Walk-In Wardrobes',
    detail: '11\'-0" × 10\'-0" personal foyer per residence and bedrooms planned for maximum walk-in wardrobe space.',
  },
];

export default function SampleHousePage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="3 BHK PALATIAL LIVING & 4 BHK DUPLEX · INTERIOR ARCHITECTURE"
        title="Interior"
        accent="Spaces"
        subtitle="Explore the full-height glass windows, wide balconies, L-shape kitchens, and serene bedrooms of THE STORIES | NARANPURA."
        breadcrumbs={[{ label: 'Interior Spaces' }]}
        actions={[
          { label: 'Schedule Site Visit', to: '/book-site-visit' },
          { label: 'Inspect Floor Plans', to: '/floor-plans', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Configurations', value: '3 BHK & 4 BHK Duplex' },
          { label: 'Floor Plate', value: 'Only 2 Units Per Floor' },
          { label: 'Arrival', value: 'Personal Lift + Foyer' },
          { label: 'Windows', value: 'Full Height Glazing' },
        ]}
      />

      <section className="py-20 sm:py-24 bg-transparent">
        <div className="shell space-y-16">
          {LIFESTYLE_PILLARS.map((item, idx) => (
            <div
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-line pt-12"
            >
              <div className={`lg:col-span-7 overflow-hidden border border-line bg-ink ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={item.image}
                  alt={item.subtitle}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-[15px] font-sans font-normal text-accent block">
                  0{idx + 1} · {item.subtitle}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-fg leading-snug">
                  {item.title}
                </h2>
                <p className="text-base text-muted leading-relaxed">{item.description}</p>
                <ul className="space-y-2.5 pt-1">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[15px] text-fg">
                      <CheckCircle2 className="w-4 h-4 text-accent-soft shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to="/floor-plans"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-colors"
                  >
                    <span>View Dimensions in Floor Plans</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-line">
            {SAMPLE_SPACES.map((space, idx) => (
              <MotionCard key={space.title} delay={idx * 0.05} className="py-5 space-y-2">
                <h3 className="font-serif text-xl font-normal text-fg">{space.title}</h3>
                <p className="text-[15px] text-muted leading-relaxed">{space.detail}</p>
              </MotionCard>
            ))}
          </div>

          <div className="p-6 sm:p-8 bg-surface border border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl text-fg">Experience {PROJECT_INFO.displayTitle} in person</h3>
              <p className="text-[15px] text-muted mt-1">{PROJECT_INFO.address}</p>
            </div>
            <Link
              to="/book-site-visit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-on-accent text-[15px] hover:bg-accent-hover transition-colors shrink-0"
            >
              <span>Schedule Site Visit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
