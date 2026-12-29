import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Zap, Compass, Maximize, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/ui/page-header';
import AboutSection from '../components/sections/about-section';
import { MotionCard } from '../components/ui/motion-primitives';
import { PROJECT_INFO } from '../data/artefino.data';

const RESIDENCE_PILLARS = [
  {
    icon: BedDouble,
    tag: 'Configurations',
    title: '3 BHK Palatial Living & 4 BHK Duplex',
    detail:
      'Choose between spacious 3 BHK residences (Unit Plan 1 & Unit Plan 2) and two-level 4 BHK Duplex Penthouses with private lounges and open terraces.',
  },
  {
    icon: Maximize,
    tag: 'Natural light & air',
    title: 'Full Height Glass & Wide Balconies',
    detail:
      '11\'-0" × 5\'-0" wide drawing-room balconies plus standing balconies in every bedroom bring airy surrounds into every room.',
  },
  {
    icon: Zap,
    tag: 'Energy & arrival',
    title: 'Lifetime Free Electricity · Personal Lift',
    detail:
      'Each residence enjoys a personal lift opening into an 11\'-0" × 10\'-0" personal foyer, paired with lifetime free electricity.',
  },
  {
    icon: Compass,
    tag: 'Low-density site',
    title: '26 Exclusive Units · 2 Units / Floor',
    detail:
      'Two pure residential blocks (Blocks A & B) along a 12.0 Mt. wide T.R.P Road in Naranpura, with cellar and ground-floor parking.',
  },
];

export default function ProjectOverviewPage() {
  return (
    <div>
      <PageHeader
        eyebrow={`${PROJECT_INFO.storeys} · ${PROJECT_INFO.unitSize} · NARANPURA`}
        title="Master Project"
        accent="Overview"
        subtitle="THE STORIES | NARANPURA is a pure residential community limited to 26 exclusive 3 BHK Palatial Living & 4 BHK Duplex residences, with only 2 units per floor and personal lift foyers."
        breadcrumbs={[{ label: 'Project Overview' }]}
        actions={[
          { label: 'Explore Floor Plans', to: '/floor-plans' },
          { label: 'Interior Spaces', to: '/sample-house', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Residences', value: '26 Exclusive Units' },
          { label: 'Floor Privacy', value: 'Only 2 Units / Floor' },
          { label: 'Arrival', value: 'Personal Lift + Foyer' },
          { label: 'Energy', value: 'Lifetime Free Power' },
        ]}
      />

      {/* Master Visual & Residence Anatomy Section */}
      <section className="py-20 sm:py-24 bg-transparent border-b border-line">
        <div className="shell space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="theme-ink lg:col-span-6 overflow-hidden border border-line bg-ink">
              <img
                src={PROJECT_INFO.media.elevationDayUrl}
                alt="THE STORIES Naranpura architectural elevation"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-fg">
                More Than A Landmark. <em className="text-accent font-medium">It’s A Promise.</em>
              </h2>
              <p className="text-base text-muted leading-relaxed">
                This development stands as a signature of highest standards — designed for those who recognise that the finest things in life don’t just happen; they are authored. Positioned beside Shree Natvar Pushti Sadan Haveli near Veer Savarkar Sports Complex in Naranpura.
              </p>

              <div className="py-4 border-t border-line flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent-soft shrink-0 mt-0.5" />
                <div className="text-[15px] text-fg-soft leading-relaxed">
                  <strong className="text-fg block">Gujarat RERA Registered</strong>
                  <span className="font-mono break-all text-[15px]">{PROJECT_INFO.reraNumber} · {PROJECT_INFO.reraWebsite}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-colors"
                >
                  <span>Explore Amenities</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line bg-surface hover:border-accent-soft text-fg text-[15px] font-normal transition-colors"
                >
                  <span>Naranpura Connectivity</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {RESIDENCE_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionCard
                  key={item.title}
                  delay={idx * 0.05}
                  className="border-t border-line py-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/15 text-accent-soft flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[15px] font-sans text-accent block">{item.tag}</span>
                  <h3 className="font-serif text-xl font-normal text-fg">{item.title}</h3>
                  <p className="text-[15px] text-muted leading-relaxed">{item.detail}</p>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      <AboutSection showIntro={false} showHighlightsBand showSpecsCards />
    </div>
  );
}
