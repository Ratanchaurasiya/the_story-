import React from 'react';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Trees,
  Building,
  Sparkles,
  Home,
  BedDouble,
  Droplets,
  Film,
  Coffee,
  Dumbbell,
  Gamepad2,
  BookOpen,
  ShoppingBag,
  Waves,
} from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem, ParallaxFrame } from '../ui/motion-primitives';
import { LIFESTYLE_PILLARS, AMENITY_HIGHLIGHT_GROUPS } from '../../data/artefino.data';

const AMENITY_ICON_MAP = {
  theatre: Film,
  banquet: Building,
  cafeteria: Coffee,
  'kitty-party': Sparkles,
  pool: Waves,
  gym: Dumbbell,
  aerobics: Trees,
  spa: Sparkles,
  'indoor-games': Gamepad2,
  multipurpose: ShieldCheck,
  skating: Trees,
  toddlers: Home,
  coworking: BookOpen,
  'guest-rooms': BedDouble,
  grocery: ShoppingBag,
  'soft-water': Droplets,
};

export default function LifestyleSection() {
  return (
    <section id="lifestyle" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell relative z-10 space-y-16 sm:space-y-24">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <TypewriterTitle
            as="h2"
            className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
          >
            Authored <em className="text-accent font-medium">Experiences</em>
          </TypewriterTitle>
          <p className="text-base text-muted leading-relaxed">
            Every corner at THE STORIES | NARANPURA is planned to bring natural light, airy surrounds, and unhurried grace — with only 26 exclusive residences.
          </p>
        </div>

        {/* Alternating 5:6 Split Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {LIFESTYLE_PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={pillar.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Parallax Frame */}
                <MotionCard
                  delay={0.05}
                  hoverY={-4}
                  className={`theme-ink lg:col-span-6 relative overflow-hidden border border-line bg-ink group ${isReversed ? 'lg:order-2' : ''
                    }`}
                >
                  <ParallaxFrame offset={18} className="aspect-[16/10] sm:aspect-[5/6] max-h-[260px] sm:max-h-none w-full">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[108%] -mt-[4%] sm:h-[116%] sm:-mt-[8%] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </ParallaxFrame>
                  <div className="absolute right-5 bottom-5 bg-surface border border-line px-5 py-4 pointer-events-none">
                    <span className="block text-[15px] font-sans text-accent-soft">
                      {pillar.subtitle}
                    </span>
                  </div>
                </MotionCard>

                {/* Narrative & Checklists */}
                <MotionItem delay={0.12} className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <h3 className="text-3xl sm:text-4xl font-serif font-normal text-fg leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {pillar.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3.5 text-base text-fg font-medium">
                        <span className="w-[26px] h-[26px] rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link href="/book-site-visit"
                      className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-all"
                    >
                      <span>Experience THE STORIES</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/floor-plans"
                      className="inline-flex items-center gap-2 px-5 py-[15px] rounded-full border border-line bg-canvas hover:border-accent-soft text-fg text-[15px] font-normal transition-colors"
                    >
                      <span>View Floor Plans</span>
                    </Link>
                  </div>
                </MotionItem>
              </article>
            );
          })}
        </div>

        {/* Categorized Podium & Club Amenities Showcase */}
        <div
          id="amenities"
          className="mt-8 border-t border-line py-6 sm:py-10 lg:py-12 space-y-10 sm:space-y-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line pb-7">
            <div className="space-y-2.5">
              <h3 className="text-3xl sm:text-4xl font-serif font-normal text-fg leading-[1.08]">
                Community &amp; <em className="text-accent font-medium">Lifestyle Pillars</em>
              </h3>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface border border-line self-start md:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
              <span className="text-[15px] font-sans font-normal text-fg">
                26 Exclusive Units · Only 2 Units Each Floor
              </span>
            </div>
          </div>

          <div className="space-y-10">
            {AMENITY_HIGHLIGHT_GROUPS.map((category, catIdx) => (
              <div
                key={category.id}
                className={catIdx > 0 ? 'pt-8 border-t border-line' : ''}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[15px] font-sans font-normal text-accent">
                      {String(catIdx + 1).padStart(2, '0')}
                    </span>
                    <h4 className="text-2xl font-serif font-normal text-fg">
                      {category.title}
                    </h4>
                  </div>
                  <p className="text-[15px] font-sans text-muted">
                    {category.subtitle}
                  </p>
                </div>

                <div className={`grid ${category.columnsClass} gap-4 sm:gap-5`}>
                  {category.items.map((amenity, itemIdx) => {
                    const IconComp = AMENITY_ICON_MAP[amenity.id] || ShieldCheck;
                    return (
                      <MotionCard
                        key={amenity.id}
                        delay={(itemIdx % 4) * 0.04}
                        hoverY={-4}
                        className="group border-t border-line py-5 sm:py-6 transition-all duration-300 flex items-start gap-4 h-full"
                      >
                        <div className="w-11 h-11 rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5 stroke-[1.6]" />
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h5 className="text-base font-serif font-normal text-fg leading-snug group-hover:text-accent-soft transition-colors">
                            {amenity.label}
                          </h5>
                          <p className="text-[15px] text-muted font-sans leading-relaxed">
                            {amenity.description}
                          </p>
                        </div>
                      </MotionCard>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
