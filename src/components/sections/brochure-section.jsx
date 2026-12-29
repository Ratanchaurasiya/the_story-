import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, MessageCircle, ArrowUpRight } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import { PROJECT_INFO } from '../../data/artefino.data';

export default function BrochureSection({ onOpenBrochure }) {
  return (
    <section id="brochure" className="py-20 sm:py-28 relative bg-transparent text-fg border-t border-line">
      <div className="shell relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Details & CTAs */}
          <MotionItem className="lg:col-span-6 space-y-6">
            <TypewriterTitle
              as="h2"
              className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
            >
              Download{' '}
              <em className="text-accent font-medium">THE STORIES</em>{' '}
              E-Brochure
            </TypewriterTitle>
            <p className="text-base text-muted leading-relaxed">
              Access the complete architectural brochure for{' '}
              <strong className="text-fg font-normal">THE STORIES | NARANPURA</strong> by {PROJECT_INFO.developer} — featuring Ground Floor, Typical Floor, 3 BHK Unit Plans 1 &amp; 2, 4 BHK Duplex Penthouse plans, material specifications, and Naranpura location map.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                '26 Exclusive Units · Only 2 Per Floor',
                '3 BHK Palatial Living & 4 BHK Duplex',
                'Personal Lift With Personal Foyer',
                'Lifetime Free Electricity',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[15px] text-fg font-medium">
                  <CheckCircle2 className="w-4 h-4 text-accent-soft shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-accent text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download E-Brochure PDF</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="theme-ink w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-ink text-cream text-[15px] font-normal hover:bg-black transition-colors cursor-pointer"
              >
                <span>Request Floor Plans &amp; Price</span>
              </button>

              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-line bg-surface text-fg text-[15px] font-normal hover:border-accent-soft transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent-soft" />
                <span>WhatsApp {PROJECT_INFO.contact.phoneShortDisplay}</span>
              </a>
            </div>
          </MotionItem>

          {/* Right: Floor Plans & Endorsement Previews */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <MotionCard delay={0.06} hoverY={-6} className="flex">
              <Link
                to="/floor-plans"
                className="group relative w-full overflow-hidden border border-line bg-surface hover:border-accent transition-all text-left flex flex-col justify-between"
              >
                <div className="theme-ink relative h-64 sm:h-72 overflow-hidden bg-ink">
                  <img
                    src={PROJECT_INFO.media.elevationDayUrl}
                    alt="THE STORIES front elevation in daylight"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 border-t border-line flex items-center justify-between text-[15px] w-full bg-surface">
                  <span className="font-normal text-fg">3 BHK &amp; 4 BHK Duplex Plans</span>
                  <ArrowUpRight className="w-4 h-4 text-accent-soft" />
                </div>
              </Link>
            </MotionCard>

            <MotionCard delay={0.14} hoverY={-6} className="flex">
              <Link
                to="/about"
                className="group relative w-full overflow-hidden border border-line bg-surface hover:border-accent transition-all text-left flex flex-col justify-between"
              >
                <div className="theme-ink relative h-64 sm:h-72 overflow-hidden bg-ink">
                  <img
                    src={PROJECT_INFO.endorsement.seatedImage}
                    alt="Endorsed by Urvashi Rautela"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 border-t border-line flex items-center justify-between text-[15px] w-full bg-surface">
                  <span className="font-normal text-fg">Endorsed by Urvashi Rautela</span>
                  <ArrowUpRight className="w-4 h-4 text-accent-soft" />
                </div>
              </Link>
            </MotionCard>
          </div>
        </div>
      </div>
    </section>
  );
}
