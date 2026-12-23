import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  ExternalLink,
  ArrowUpRight,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { MotionCard } from '../ui/motion-primitives';
import HlsVideoPlayer from '../media/hls-video-player';
import VideoLightbox from '../media/video-lightbox';
import { PROJECT_INFO, SPECIAL_FEATURES } from '../../data/artefino.data';

export default function VideoShowcaseSection({ autoPlayFeaturedOnView = false }) {
  const [activeEmbeds, setActiveEmbeds] = useState({
    featured: false,
    furnished: false,
    naked: false,
    location: false,
  });
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const videos = PROJECT_INFO.media.videos;
  const featuredFilm = videos[0];

  const enableEmbed = (key) => {
    setActiveEmbeds((prev) => ({ ...prev, [key]: true }));
  };

  const closeFullscreen = useCallback(() => setFullscreenVideo(null), []);

  // Opening the cinema view stops the matching inline player so two copies never play at once.
  const openFullscreen = (video) => {
    setActiveEmbeds((prev) => ({ ...prev, [video.id]: false, featured: false }));
    setFullscreenVideo(video);
  };

  return (
    <section id="videos" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif font-normal text-[clamp(36px,4.6vw,58px)] leading-[1.05] text-fg mt-3.5 mb-0">
              A closer look at <em className="text-accent font-medium">your future home</em>
            </h2>
          </div>
          <p className="max-w-[440px] text-muted text-base m-0 leading-relaxed">
            Watch the Furnished Sample House walkthrough, explore the 4000 Sq. Ft. Naked Sample House tour, and preview Thaltej connectivity.
          </p>
        </div>

        {/* 21:9 Cinema Featured Film Frame */}
        <div className="relative overflow-hidden aspect-[16/9] lg:aspect-[21/9] bg-black border border-line group">
          {activeEmbeds.featured || autoPlayFeaturedOnView ? (
            <HlsVideoPlayer
              hlsSrc={featuredFilm.hlsSrc}
              mp4Src={featuredFilm.videoSrc}
              poster={featuredFilm.thumbnailUrl}
              title={featuredFilm.title}
              controls
              autoPlay={activeEmbeds.featured}
              autoPlayOnView={autoPlayFeaturedOnView && !activeEmbeds.featured}
              muted={autoPlayFeaturedOnView && !activeEmbeds.featured}
              loop={autoPlayFeaturedOnView && !activeEmbeds.featured}
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <button
              type="button"
              onClick={() => enableEmbed('featured')}
              aria-label={`Play ${featuredFilm.title}`}
              className="relative w-full h-full block cursor-pointer"
            >
              <img
                src={featuredFilm.thumbnailUrl}
                alt={featuredFilm.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96px] h-[96px] rounded-full bg-white/15 backdrop-blur-md border border-white/35 flex items-center justify-center text-cream group-hover:bg-accent group-hover:border-accent transition-all">
                <Play className="w-8 h-8 fill-white ml-1" />
              </span>
              <span className="absolute left-7 bottom-6 text-left text-cream">
                <span className="text-[15px] font-sans text-accent-soft block">
                  Sample House Ready · HLS Video
                </span>
                <strong className="font-serif text-3xl sm:text-4xl font-medium block mt-0.5">
                  ARTEFINO | Thaltej
                </strong>
              </span>
            </button>
          )}
        </div>

        {/* All 3 Structured Walkthrough Cards */}
        <div className="space-y-8">
          {videos.map((video, idx) => {
            const isReversed = idx % 2 === 1;
            const isPlayingInline = Boolean(activeEmbeds[video.id]);

            return (
              <MotionCard
                key={video.id}
                as="article"
                tilt={1.5}
                delay={idx * 0.05}
                hoverY={-3}
                className="border-t border-line py-4 sm:py-6 lg:py-7 transition-colors shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div
                    className={`theme-ink lg:col-span-7 relative aspect-[16/9] w-full overflow-hidden bg-ink group ${isReversed ? 'lg:order-2' : ''
                      }`}
                  >
                    {isPlayingInline ? (
                      video.hlsSrc || video.videoSrc ? (
                        <HlsVideoPlayer
                          hlsSrc={video.hlsSrc}
                          mp4Src={video.videoSrc}
                          poster={video.thumbnailUrl}
                          title={video.title}
                          controls
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover bg-black"
                        />
                      ) : (
                        <iframe
                          title={video.title}
                          src={`${video.embedUrl}&autoplay=1`}
                          loading="lazy"
                          className="w-full h-full border-0 bg-black"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => enableEmbed(video.id)}
                        className="relative w-full h-full block cursor-pointer"
                        aria-label={`Play ${video.title}`}
                      >
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-ink/25 group-hover:bg-ink/10 transition-colors flex items-center justify-center">
                          <span className="w-16 h-16 rounded-full bg-accent text-on-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 fill-current ml-0.5" />
                          </span>
                        </div>
                      </button>
                    )}

                    <div className="absolute top-3.5 left-3.5 pointer-events-none flex items-center gap-2">
                      <span className="theme-ink px-3 py-1 rounded-full bg-ink/85 backdrop-blur-md border border-line text-accent-soft text-[15px] font-sans font-normal">
                        {video.tag}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openFullscreen(video)}
                      aria-label={`Open ${video.title} in fullscreen`}
                      className="theme-ink absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-ink/85 border border-white/25 text-cream hover:bg-accent hover:border-accent flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div
                    className={`lg:col-span-5 flex flex-col justify-between gap-6 px-1 sm:px-2 lg:px-0 ${isReversed ? 'lg:order-1' : ''
                      }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-accent">
                          <span className="w-6 h-6 rounded-full bg-accent/15 text-accent-soft inline-flex items-center justify-center text-[15px] tracking-normal">
                            {video.number}
                          </span>
                          {video.badge}
                        </span>
                        <span className="text-[15px] font-sans font-normal text-muted">
                          {video.videoSrc ? 'HD Walkthrough' : 'YouTube Video'}
                        </span>
                      </div>

                      <h3 className="font-serif font-normal text-[clamp(28px,3vw,38px)] leading-[1.1] text-fg m-0">
                        {video.title}
                      </h3>

                      <p className="text-base text-muted leading-relaxed m-0">
                        {video.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {video.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-canvas border border-line text-[15px] font-medium text-fg-soft"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-line flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openFullscreen(video)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Fullscreen</span>
                      </button>

                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-line bg-canvas hover:border-accent-soft text-[15px] font-normal text-fg transition-colors"
                      >
                        <span>{video.videoSrc ? 'Direct Video File' : 'Open on YouTube'}</span>
                        <ExternalLink className="w-3 h-3 text-accent-soft" />
                      </a>
                    </div>
                  </div>
                </div>
              </MotionCard>
            );
          })}
        </div>

        {/* Summary Highlights Strip */}
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-sans font-normal text-accent">
                <Sparkles className="w-3.5 h-3.5" />
                <span>At a glance</span>
              </span>
              <h3 className="text-3xl font-serif font-normal text-fg mt-1.5">
                Community <em className="text-accent font-medium">Specifications</em>
              </h3>
            </div>
            <Link
              to="/floor-plans"
              className="inline-flex items-center gap-1.5 text-[15px] font-normal text-fg hover:text-accent"
            >
              <span>Explore Floor Plans</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPECIAL_FEATURES.slice(0, 8).map((feat, idx) => (
              <MotionCard
                key={feat.category}
                delay={idx * 0.04}
                hoverY={-3}
                className="border-t border-line py-5 transition-colors"
              >
                <span className="text-[15px] font-sans font-normal text-accent block">
                  {String(idx + 1).padStart(2, '0')} · {feat.category}
                </span>
                <p className="text-[15px] font-medium text-fg mt-1.5 leading-relaxed">
                  {feat.detail}
                </p>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Video Overlay */}
      <VideoLightbox video={fullscreenVideo} onClose={closeFullscreen} />
    </section>
  );
}
