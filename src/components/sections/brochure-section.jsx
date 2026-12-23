import React, { useCallback, useState } from 'react';
import { CheckCircle2, FileText, MessageCircle, Play, ExternalLink, Maximize2 } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import VideoLightbox from '../media/video-lightbox';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import { PROJECT_INFO } from '../../data/artefino.data';

export default function BrochureSection({ onOpenBrochure }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeActiveVideo = useCallback(() => setActiveVideo(null), []);
  const furnishedVideo = PROJECT_INFO.media.videos[0];
  const nakedVideo = PROJECT_INFO.media.videos[1];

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
              <em className="text-accent font-medium">ARTEFINO | THALTEJ</em>{' '}
              E-Brochure
            </TypewriterTitle>
            <p className="text-base text-muted leading-relaxed">
              Access the complete architectural brochure for{' '}
              <strong className="text-fg font-normal">ARTEFINO | THALTEJ</strong> by {PROJECT_INFO.developer} — featuring Basement, Ground, First-Floor Podium, Typical Floor, and 4 BHK Unit Plans (Type A, B &amp; C), RERA credentials, and premium specifications.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                '11 Storeys · 165 Exclusive Residences',
                '4 BHK Unit Plans (Type A, B & C)',
                '43,200 Sq. Ft. Podium · 40+ Amenities',
                'Only 1 Km from Palladium Mall',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[15px] text-fg font-medium">
                  <CheckCircle2 className="w-4 h-4 text-accent-soft shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-accent text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Download E-Brochure PDF</span>
              </a>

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
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </MotionItem>

          {/* Right: Furnished & Naked Sample House Previews */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <MotionCard delay={0.06} hoverY={-6} className="flex">
              <button
                type="button"
                onClick={() => setActiveVideo(furnishedVideo)}
                className="group relative w-full overflow-hidden border border-line bg-surface hover:border-accent transition-all text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="theme-ink relative h-64 sm:h-72 overflow-hidden bg-ink">
                  <img
                    src={furnishedVideo.thumbnailUrl}
                    alt={furnishedVideo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/10 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-accent text-on-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-line flex items-center justify-between text-[15px] w-full bg-surface">
                  <span className="font-normal text-fg">Furnished Sample House</span>
                  <Maximize2 className="w-4 h-4 text-accent-soft" />
                </div>
              </button>
            </MotionCard>

            <MotionCard delay={0.14} hoverY={-6} className="flex">
              <button
                type="button"
                onClick={() => setActiveVideo(nakedVideo)}
                className="group relative w-full overflow-hidden border border-line bg-surface hover:border-accent transition-all text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="theme-ink relative h-64 sm:h-72 overflow-hidden bg-ink">
                  <img
                    src={nakedVideo.thumbnailUrl}
                    alt={nakedVideo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/10 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-accent text-on-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-line flex items-center justify-between text-[15px] w-full bg-surface">
                  <span className="font-normal text-fg">Naked Sample House</span>
                  <Maximize2 className="w-4 h-4 text-accent-soft" />
                </div>
              </button>
            </MotionCard>
          </div>
        </div>
      </div>

      <VideoLightbox video={activeVideo} onClose={closeActiveVideo} />
    </section>
  );
}
