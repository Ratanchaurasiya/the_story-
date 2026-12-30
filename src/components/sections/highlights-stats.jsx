import React from 'react';
import { BedDouble, Zap, ShieldCheck, Building2, MapPin, Sparkles, Car, Home } from 'lucide-react';
import AnimatedCounter from '../ui/animated-counter';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard } from '../ui/motion-primitives';
import { PROJECT_INFO } from '../../data/artefino.data';

const HighlightsStats = () => {
  return (
    <section id="highlights" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell relative z-10 space-y-12 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <div className="space-y-3 max-w-2xl">
            <TypewriterTitle
              as="h2"
              className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
            >
              A rare route to <em className="text-accent font-medium">quiet luxury</em>
            </TypewriterTitle>
          </div>
          <p className="text-base text-muted leading-relaxed max-w-md">
            Thoughtfully planned 3 BHK Palatial Living &amp; 4 BHK Duplex Penthouses limited to 26 exclusive residences in Naranpura, Ahmedabad.
          </p>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 2x2 Dark Full-Bleed Feature Tile */}
          <MotionCard
            as="article"
            delay={0.04}
            hoverY={-6}
            className="theme-ink group relative sm:col-span-2 lg:row-span-2 overflow-hidden min-h-[260px] sm:min-h-[380px] lg:min-h-[440px] flex flex-col justify-end text-cream bg-ink"
          >
            <img
              src={PROJECT_INFO.media.elevationDayUrl}
              alt="THE STORIES Naranpura architectural elevation"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(transparent 10%, rgba(17,16,15,0.78) 45%, rgba(17,16,15,0.94) 100%)',
              }}
            />
            <div className="relative z-10 p-7 sm:p-9 space-y-3">
              <div className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-cream">
                <Building2 className="w-4 h-4" />
                <span>Pure Residential Project</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-normal text-cream leading-tight">
                <AnimatedCounter value="26" /> Exclusive Units · Blocks A &amp; B
              </h3>
              <p className="text-[15px] text-fg-soft leading-relaxed max-w-md">
                Only 26 boutique residences designed for those who recognise that the finest things in life don’t just happen; they are authored.
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — Only 2 Units Each Floor */}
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
                2 / Floor
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Only 2 Units Each Floor · Pure Residential Privacy
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — Lifetime Free Electricity */}
          <MotionCard
            as="article"
            delay={0.12}
            hoverY={-6}
            className="group border-t border-line py-7 flex flex-col justify-between min-h-[210px] transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-fg">
                Lifetime
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Free Electricity for every residence
              </p>
            </div>
          </MotionCard>

          {/* Dark Contrast Tile — Personal Lift & Foyer */}
          <MotionCard
            as="article"
            delay={0.16}
            hoverY={-6}
            className="theme-ink group bg-ink border border-ink p-7 flex flex-col justify-between min-h-[210px] text-cream transition-all"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-surface text-accent-soft flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="pt-6 space-y-1.5">
              <h3 className="text-3xl font-serif font-normal text-cream">
                11&apos;-0&quot; × 10&apos;-0&quot;
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Personal Lift With Personal Foyer
              </p>
            </div>
          </MotionCard>

          {/* Paper Tile — Indoor Game & Gym */}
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
                32&apos;-0&quot; × 24&apos;-8&quot;
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                Indoor Game Hall &amp; Fitness Gym
              </p>
            </div>
          </MotionCard>

          {/* Wide Tile — 3 BHK & 4 BHK Duplex */}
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
                  3 BHK Palatial Living &amp; 4 BHK Duplex
                </h3>
                <span className="text-[15px] font-normal px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-soft">
                  Full Height Glass Windows
                </span>
              </div>
              <p className="text-[15px] text-muted leading-relaxed">
                L-shape kitchen space, wide 11&apos;-0&quot; × 5&apos;-0&quot; balcony, walk-in wardrobe space, and standing balconies in all bedrooms.
              </p>
            </div>
          </MotionCard>

          {/* Wide Tile — Naranpura Location & Parking */}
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
                  12.0 Mt. Wide T.R.P Road · Cellar &amp; GF Parking
                </h3>
                <span className="inline-flex items-center gap-1 text-[15px] font-normal px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-soft">
                  <MapPin className="w-3 h-3" />
                  5 Temples &amp; Jain Derasars
                </span>
              </div>
              <p className="text-[15px] text-muted leading-relaxed">
                Beside Shree Natvar Pushti Sadan Haveli, near Veer Savarkar Sports Complex, Naranpura, Ahmedabad 380063.
              </p>
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
};

export default HighlightsStats;
