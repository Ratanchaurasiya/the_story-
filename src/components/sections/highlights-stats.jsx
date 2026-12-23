import React from 'react';
import { BedDouble, TreePine, ShieldCheck, Building2, MapPin, Sparkles, Car, Home } from 'lucide-react';
import AnimatedCounter from '../ui/animated-counter';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard } from '../ui/motion-primitives';
import { PROJECT_HIGHLIGHTS, PROJECT_INFO } from '../../data/artefino.data';

const findHighlight = (id, fallback) =>
  PROJECT_HIGHLIGHTS.find((item) => item.id === id) || fallback;

const HighlightsStats = () => {
  const exclusiveResidences = findHighlight('exclusive-residences', {});
  const floorPrivacy = findHighlight('floor-privacy', {});
  const openSpace = findHighlight('open-space', {});
  const podiumLifestyle = findHighlight('podium-lifestyle', {});
  const landParcel = findHighlight('land-parcel', {});
  const palladiumLocation = findHighlight('palladium-location', {});

  return (
    <section id="highlights" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell relative z-10 space-y-12 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <div className="space-y-3 max-w-2xl">
            <TypewriterTitle
              as="h2"
              className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
            >
              Designed around <em className="text-accent font-medium">your lifestyle</em>
            </TypewriterTitle>
          </div>
          <p className="text-base text-muted leading-relaxed max-w-md">
            Thoughtfully planned 4 BHK residences with generous spaces, 43,200 sq. ft. elevated podium, and 40+ club-class amenities.
          </p>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 2x2 Dark Full-Bleed Feature Tile */}
          <MotionCard
            as="article"
            delay={0.04}
            hoverY={-6}
            className="theme-ink group relative sm:col-span-2 lg:row-span-2 overflow-hidden min-h-[380px] sm:min-h-[440px] flex flex-col justify-end text-cream bg-ink"
          >
            <img
              src={PROJECT_INFO.media.aerialMasterUrl}
              alt="ARTEFINO Thaltej aerial master plan — 9 towers and central podium"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(transparent 10%, rgba(14,28,33,0.78) 45%, rgba(14,28,33,0.94) 100%)',
              }}
            />
            <div className="relative z-10 p-7 sm:p-9 space-y-3">
              <div className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-cream">
                <Building2 className="w-4 h-4" />
                <span>Low-density living</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-normal text-cream leading-tight">
                <AnimatedCounter value={exclusiveResidences.metric} /> · Blocks A to I
              </h3>
              <p className="text-[15px] text-fg-soft leading-relaxed max-w-md">
                {exclusiveResidences.description}
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — Just 2 Homes Per Floor */}
          <MotionCard
            as="article"
            delay={0.08}
            hoverY={-6}
            className="group border-t border-line py-7 flex flex-col justify-between min-h-[210px] transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-fg">
                {floorPrivacy.metric}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                {floorPrivacy.title} · {floorPrivacy.subtitle}
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — 43,200 Sq. Ft. Podium */}
          <MotionCard
            as="article"
            delay={0.12}
            hoverY={-6}
            className="group border-t border-line py-7 flex flex-col justify-between min-h-[210px] transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-fg">
                {podiumLifestyle.metric}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Sq. Ft. Podium · 40+ club-class amenities
              </p>
            </div>
          </MotionCard>

          {/* Dark Contrast Tile — 350 Ft. Open Space */}
          <MotionCard
            as="article"
            delay={0.16}
            hoverY={-6}
            className="theme-ink group bg-ink border border-ink p-7 flex flex-col justify-between min-h-[210px] text-cream transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-surface text-accent-soft flex items-center justify-center shrink-0">
              <TreePine className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-cream">
                <AnimatedCounter value={openSpace.metric} />
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Open landscaped space between towers
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — 1,18,935 Sq. Ft. Land Parcel */}
          <MotionCard
            as="article"
            delay={0.2}
            hoverY={-6}
            className="group border-t border-line py-7 flex flex-col justify-between min-h-[210px] transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-fg">
                {landParcel.metric}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Sq. Ft. Land Parcel · All-Side Open Project
              </p>
            </div>
          </MotionCard>

          {/* Wide Tile — 2 Living Areas + 4 Master Bedrooms */}
          <MotionCard
            as="article"
            delay={0.22}
            hoverY={-6}
            className="group sm:col-span-2 border-t border-line py-7 flex flex-col sm:flex-row sm:items-center gap-5 transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <BedDouble className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-fg">
                  2 Living Areas + 4 Master Bedrooms
                </h3>
                <span className="text-[15px] font-normal px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-soft">
                  21&apos;7&quot; × 5&apos; Balcony Option
                </span>
              </div>
              <p className="text-[15px] text-muted leading-relaxed">
                Thoughtfully planned 4 BHK residences with 2 spacious balconies and an expansive deck option for elevated family living.
              </p>
            </div>
          </MotionCard>

          {/* Wide Tile — 3 Car Parks + 1 Km Palladium Mall */}
          <MotionCard
            as="article"
            delay={0.26}
            hoverY={-6}
            className="group sm:col-span-2 border-t border-line py-7 flex flex-col sm:flex-row sm:items-center gap-5 transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-fg">
                  3 Dedicated Car Parks · {palladiumLocation.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-[15px] font-normal px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-soft">
                  <MapPin className="w-3 h-3" />
                  {palladiumLocation.metric}
                </span>
              </div>
              <p className="text-[15px] text-muted leading-relaxed">
                Basement &amp; Ground Floor parking in a serene Thaltej enclave along Artefino Road near Zydus Cancer Hospital.
              </p>
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
};

export default HighlightsStats;
