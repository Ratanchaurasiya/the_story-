import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Car, Compass, Maximize, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/ui/page-header';
import AboutSection from '../components/sections/about-section';
import { MotionCard } from '../components/ui/motion-primitives';
import { PROJECT_INFO } from '../data/artefino.data';

const RESIDENCE_PILLARS = [
  {
    icon: BedDouble,
    tag: 'Interior zoning',
    title: '2 Living Areas + 4 Master Bedrooms',
    detail:
      'Every 4 BHK home separates the formal drawing room from the family lounge, complemented by a dining axis, kitchen, store room, puja alcove, and 4 master bedrooms.',
  },
  {
    icon: Maximize,
    tag: 'Outdoor decks',
    title: '2 Spacious Balconies · 21\'7" × 5\' Option',
    detail:
      'Dual sit-out balconies bring garden air and courtyard light into the home, highlighted by an expansive 21\'7" × 5\' balcony option on select plans.',
  },
  {
    icon: Car,
    tag: 'Dedicated parking',
    title: '3 Dedicated Car Parks Per Home',
    detail:
      'Basement + Ground Floor parking off a 25 ft. wide gated entry on the 12.00 mt. road ensures 3 allocated car parks plus a dedicated car wash bay.',
  },
  {
    icon: Compass,
    tag: 'Low-density site',
    title: '350 Ft. Open Space · 2 Homes / Floor',
    detail:
      'Nine 11-storey towers (Blocks A to I) framed around a 1,18,935 sq. ft. site deliver all-side openness and dedicated elevator foyer privacy.',
  },
];

export default function ProjectOverviewPage() {
  return (
    <div>
      <PageHeader
        eyebrow={`${PROJECT_INFO.storeys} · ${PROJECT_INFO.unitSize} · THALTEJ`}
        title="Master Project"
        accent="Overview"
        subtitle="ARTEFINO | THALTEJ is an 11-storey pure residential 4 BHK community spread across 1,18,935 sq. ft., anchoring low-density floor plates around a 43,200 sq. ft. elevated podium."
        breadcrumbs={[{ label: 'Project Overview' }]}
        actions={[
          { label: 'Explore Floor Plans', to: '/floor-plans' },
          { label: 'Watch Sample House', to: '/sample-house', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Residences', value: '165 Pure 4 BHK Units' },
          { label: 'Land Parcel', value: '1,18,935 Sq. Ft.' },
          { label: 'First Floor Podium', value: '43,200 Sq. Ft.' },
          { label: 'Parking Allotment', value: '3 Car Parks / Home' },
        ]}
      />

      {/* Master Visual & Residence Anatomy Section */}
      <section className="py-20 sm:py-24 bg-transparent border-b border-line">
        <div className="shell space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="theme-ink lg:col-span-6 overflow-hidden border border-line bg-ink">
              <img
                src={PROJECT_INFO.media.aerialMasterUrl}
                alt="ARTEFINO Thaltej aerial master site overview across Blocks A to I"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-fg">
                Less Density. More Privacy. <em className="text-accent font-medium">More Space.</em>
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Engineered as a nine-tower community (Blocks A to I) along Artefino Road near Zydus Cancer Hospital, ARTEFINO elevates vehicle-free leisure onto a 43,200 sq. ft. First Floor Podium while maintaining 350 ft. of open air between opposing towers.
              </p>

              <div className="py-4 border-t border-line flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent-soft shrink-0 mt-0.5" />
                <div className="text-[15px] text-fg-soft leading-relaxed">
                  <strong className="text-fg block">Gujarat RERA Registered</strong>
                  <span className="font-mono break-all text-[15px]">{PROJECT_INFO.reraNumber}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-colors"
                >
                  <span>Explore 40+ Amenities</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line bg-surface hover:border-accent-soft text-fg text-[15px] font-normal transition-colors"
                >
                  <span>Thaltej Connectivity</span>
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
                  <div className="w-11 h-11 rounded-full bg-accent/15 text-accent-soft flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[15px] font-sans font-normal text-accent block pt-1">
                    {item.tag}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-fg">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-muted leading-relaxed">{item.detail}</p>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      <AboutSection showIntro={false} showHighlightsBand showSpecsCards={false} />
    </div>
  );
}
