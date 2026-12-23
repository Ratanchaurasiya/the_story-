import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Maximize2, Play, Sparkles } from 'lucide-react';
import PageHeader from '../components/ui/page-header';
import HlsVideoPlayer from '../components/media/hls-video-player';
import VideoLightbox from '../components/media/video-lightbox';
import BrochureSection from '../components/sections/brochure-section';
import { MotionCard } from '../components/ui/motion-primitives';
import { PROJECT_INFO } from '../data/artefino.data';

const SAMPLE_SPACES = [
  {
    title: 'Formal Drawing Room + Family Lounge',
    detail: 'Distinct dual living areas allow formal guest hosting alongside relaxed everyday family time.',
  },
  {
    title: '4 Master Bedroom Suites',
    detail: 'All four bedrooms feature attached bath suites and cross-ventilated exterior proportions.',
  },
  {
    title: '21\'7" × 5\' Large Balcony Option',
    detail: 'Dual sit-out balconies opening onto landscaped central podium lawns or city skies.',
  },
  {
    title: 'Italian Marble Foyer & Living',
    detail: 'Delivered with Kohler fittings, Schneider/Legrand modular switches, and veneer doors on teak frames.',
  },
];

export default function SampleHousePage({ onOpenBrochure }) {
  const [nakedPlaying, setNakedPlaying] = useState(false);
  const [fullscreenVideo, setFullscreenVideo] = useState(null);
  const closeFullscreenVideo = useCallback(() => setFullscreenVideo(null), []);

  const furnishedVideo = PROJECT_INFO.media.videos[0];
  const nakedVideo = PROJECT_INFO.media.videos[1];

  return (
    <div>
      <PageHeader
        eyebrow="FURNISHED & BARE-SHELL TOURS · READY TO INSPECT"
        title="4 BHK"
        accent="Sample House"
        subtitle="Walk through the Furnished Sample House and inspect the unplastered spatial clarity of our 4000 Sq. Ft. Naked Sample House at ARTEFINO | THALTEJ."
        breadcrumbs={[{ label: 'Sample House' }]}
        actions={[
          { label: 'Schedule Live Tour', to: '/book-site-visit' },
          { label: 'Inspect Unit Plans', to: '/floor-plans', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Configuration', value: '2 Living + 4 Master Beds' },
          { label: 'Floor Plate', value: 'Just 2 Homes Per Floor' },
          { label: 'Balcony Option', value: '21\'7" × 5\' Large Deck' },
          { label: 'Status', value: 'Sample House Ready' },
        ]}
      />

      {/* Primary Featured Furnished Sample House Theater (Viewport Auto-Play / Pause) */}
      <section className="py-20 sm:py-24 bg-transparent">
        <div className="shell space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-t border-line py-5 sm:py-8 shadow-xs">
            <div className="lg:col-span-7 relative aspect-video overflow-hidden bg-black">
              <HlsVideoPlayer
                hlsSrc={furnishedVideo.hlsSrc}
                mp4Src={furnishedVideo.videoSrc}
                poster={furnishedVideo.thumbnailUrl}
                title={furnishedVideo.title}
                autoPlayOnView
                muted
                loop
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
              />
              <button
                type="button"
                onClick={() => setFullscreenVideo(furnishedVideo)}
                aria-label="Open Furnished Sample House in fullscreen"
                className="theme-ink absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-ink/85 border border-white/25 text-cream hover:bg-accent flex items-center justify-center cursor-pointer transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-accent">
                <Sparkles className="w-3.5 h-3.5" />
                <span>01 · {furnishedVideo.badge}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-fg">
                {furnishedVideo.title}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {furnishedVideo.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {furnishedVideo.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-canvas border border-line text-[15px] font-medium text-fg-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setFullscreenVideo(furnishedVideo)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal cursor-pointer transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch With Audio</span>
                </button>
                <Link
                  to="/book-site-visit"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line bg-canvas hover:border-accent-soft text-fg text-[15px] font-normal"
                >
                  <span>Book Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 4000 Sq. Ft. Naked Sample House Inspection Card */}
          <div className="theme-ink grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-ink text-cream border border-line p-5 sm:p-8">
            <div className="lg:col-span-5 space-y-4 lg:order-1 order-2">
              <span className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-accent-soft">
                <span>02 · {nakedVideo.badge}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-cream">
                {nakedVideo.title}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {nakedVideo.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {nakedVideo.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="theme-ink px-3 py-1 rounded-full bg-ink border border-line text-[15px] text-accent-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setFullscreenVideo(nakedVideo)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal cursor-pointer transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Inspect Naked Tour Fullscreen</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative aspect-video overflow-hidden bg-black lg:order-2 order-1">
              {nakedPlaying ? (
                <HlsVideoPlayer
                  hlsSrc={nakedVideo.hlsSrc}
                  mp4Src={nakedVideo.videoSrc}
                  poster={nakedVideo.thumbnailUrl}
                  title={nakedVideo.title}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setNakedPlaying(true)}
                  aria-label={`Play ${nakedVideo.title}`}
                  className="relative w-full h-full block cursor-pointer group focus:outline-none"
                >
                  <img
                    src={nakedVideo.thumbnailUrl}
                    alt={nakedVideo.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-accent text-on-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* 4 BHK Inside Spatial Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SAMPLE_SPACES.map((space, idx) => (
              <MotionCard
                key={space.title}
                delay={idx * 0.05}
                className="border-t border-line py-6 space-y-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-accent-soft" />
                <h3 className="font-serif text-xl font-normal text-fg">
                  {space.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed">{space.detail}</p>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      <BrochureSection onOpenBrochure={onOpenBrochure} />

      <VideoLightbox video={fullscreenVideo} onClose={closeFullscreenVideo} />
    </div>
  );
}
