import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import {
  PREMIUM_SPECIFICATIONS,
  PROJECT_INFO,
} from '../../data/artefino.data';

const BROCHURE_CHAPTERS = [
  {
    quote: '“The world is round so that friendship may encircle it.”',
    author: 'Pierre Teilhard de Chardin',
    highlights: ['26 Exclusive Units', 'Lifetime Free Electricity'],
  },
  {
    quote: '“Adopt the pace of nature: her secret is patience.”',
    author: 'Ralph Waldo Emerson',
    highlights: ['Pure Residential Project', 'Only 2 Units Each Floor'],
  },
  {
    quote: '“Light, God’s eldest daughter, is a principal beauty in a building.”',
    author: 'Thomas Fuller',
    highlights: ['Full Height Glass Windows', 'Personal Lift With Personal Foyer'],
  },
  {
    quote: '“Your house shall be not an anchor but a mast.”',
    author: 'Kahlil Gibran',
    highlights: ['5 Temples & Jain Derasars In Close Vicinity', 'Wide Balcony With Airy Surround'],
  },
  {
    quote: '“A thing of beauty is a joy for ever.”',
    author: 'John Keats',
    highlights: ['L-Shape Kitchen Space', 'Modern Architecture Masterpiece'],
  },
  {
    quote: '“Grace is found in the unhurried movement of a soul at peace.”',
    author: 'Johann Wolfgang von Goethe',
    highlights: ['Dedicated Space For Wardrobe With Max. Walk-In Space', 'All Bedrooms With Standing Balconies'],
  },
];

export default function BrochureStory({ onOpenBrochure }) {
  return (
    <section className="py-20 sm:py-28 bg-transparent border-t border-line">
      <div className="shell space-y-20">
        {/* Endorsement & Promise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <MotionCard
            delay={0.05}
            hoverY={-4}
            className="theme-ink lg:col-span-5 max-w-[300px] sm:max-w-[360px] lg:max-w-none mx-auto w-full overflow-hidden border border-line bg-ink"
          >
            <img
              src={PROJECT_INFO.endorsement.seatedImage}
              alt="Urvashi Rautela — Endorsed By"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/5] object-cover object-top"
            />
          </MotionCard>

          <MotionItem delay={0.1} className="lg:col-span-7 space-y-6">
            <span className="text-[15px] font-sans font-normal tracking-[0.12em] uppercase text-accent block">
              {PROJECT_INFO.endorsement.role} · {PROJECT_INFO.endorsement.name}
            </span>
            <blockquote className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.16] text-fg font-normal">
              {PROJECT_INFO.endorsement.quote}
            </blockquote>
            <p className="text-base text-muted leading-relaxed max-w-xl">
              <strong className="font-normal text-fg">{PROJECT_INFO.subTagline}</strong>{' '}
              {PROJECT_INFO.quietLuxuryQuote}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenBrochure?.()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download Official Brochure (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenBrochure?.()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-line bg-surface hover:border-accent text-fg text-[15px] font-normal transition-colors cursor-pointer"
              >
                <span>Request Floor Plans</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </MotionItem>
        </div>

        {/* Brochure Literary Chapters & Highlights */}
        <div className="space-y-8 border-t border-line pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-fg">
              Every chapter of <em className="text-accent font-medium">THE STORIES</em>
            </h2>
            <Link href="/highlights" className="link-draw text-[15px] text-fg">
              Explore all project highlights
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BROCHURE_CHAPTERS.map((item, idx) => (
              <MotionCard
                key={item.author}
                delay={(idx % 3) * 0.05}
                className="p-6 bg-surface border border-line space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-xs tracking-[0.14em] uppercase text-accent block">
                    {item.author}
                  </span>
                  <p className="font-serif text-xl text-fg leading-snug">
                    {item.quote}
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-line">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-[15px] text-fg-soft">
                      <CheckCircle2 className="w-4 h-4 text-accent-soft shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </MotionCard>
            ))}
          </div>
        </div>

        {/* Brochure Specifications (7 Categories) */}
        <div className="space-y-8 border-t border-line pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-fg">
              Material <em className="text-accent font-medium">Specifications</em>
            </h2>
            <Link href="/floor-plans" className="link-draw text-[15px] text-fg">
              View floor plans &amp; dimensions
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PREMIUM_SPECIFICATIONS.map((spec) => (
              <div
                key={spec.category}
                className="p-5 bg-surface border border-line space-y-2.5"
              >
                <h3 className="font-serif text-xl font-normal text-accent">
                  {spec.category}
                </h3>
                <ul className="space-y-1.5 text-[15px] text-muted leading-relaxed">
                  {spec.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
