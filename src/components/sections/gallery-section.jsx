import React, { useCallback, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Play, Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import HlsVideoPlayer from '../media/hls-video-player';
import { GALLERY_ITEMS } from '../../data/artefino.data';
import { useModalBehavior } from '../../hooks/use-modal-behavior';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))],
    [],
  );

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter(
      (item) => activeCategory === 'All' || item.category === activeCategory
    );
  }, [activeCategory]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] || null : null;

  const viewerRef = useRef(null);
  const closeViewer = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(
    () => setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length)),
    [filteredItems.length],
  );
  const showPrev = useCallback(
    () => setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length)),
    [filteredItems.length],
  );

  useModalBehavior(Boolean(activeItem), closeViewer, {
    containerRef: viewerRef,
    onKeyDown: (event) => {
      if (event.key === 'ArrowRight') showNext();
      if (event.key === 'ArrowLeft') showPrev();
    },
  });

  // Basic swipe navigation for touch devices
  const touchStartX = useRef(null);
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 50 || activeItem?.type === 'video') return;
    if (deltaX < 0) showNext();
    else showPrev();
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(null);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell relative z-10">
        {/* Gallery Head + Pill Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="min-w-0">
            <h2 className="font-serif font-normal text-[clamp(36px,4.6vw,58px)] leading-[1.05] text-fg mt-3.5 mb-0">
              Architecture, interiors &amp; <em className="text-accent font-medium">open spaces</em>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Gallery category filters"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 bg-canvas border border-line rounded-2xl sm:rounded-full p-[5px] max-w-full shrink-0 self-start lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-[15px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-accent-soft text-on-accent'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[190px] sm:auto-rows-[240px] gap-3.5">
          {filteredItems.map((item, idx) => {
            const isVideo = item.type === 'video';
            const isHeroTile = idx === 0 && filteredItems.length >= 4;
            const isTallTile = idx === 3 && filteredItems.length >= 6;
            const spanClasses = isHeroTile
              ? 'sm:col-span-2 sm:row-span-2'
              : isTallTile
                ? 'lg:row-span-2'
                : '';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={isVideo ? `Play ${item.title}` : `View ${item.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: (idx % 6) * 0.04, ease: [0.2, 0.7, 0.2, 1] }}
                className={`group relative overflow-hidden bg-fg/[0.05] p-0 border-0 text-left ${
                  isVideo ? 'cursor-pointer' : 'cursor-zoom-in'
                } ${spanClasses}`}
              >
                <img
                  src={item.image || item.src}
                  alt={item.title}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    item.id === 'foyer-lobby' ? 'object-[82%_50%]' : 'object-center'
                  } group-hover:scale-[1.07] transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300" />
                {isVideo ? (
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent text-on-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-fg opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <Expand className="w-4 h-4" />
                  </span>
                )}
                <div className="absolute left-4 right-4 bottom-3.5 z-[1] translate-y-1 sm:translate-y-2 sm:opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                  <span className="block text-[15px] font-normal text-cream">
                    {item.category}
                  </span>
                  <span className="block font-serif text-base sm:text-lg font-medium text-cream leading-snug truncate">
                    {item.title}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-between gap-3 text-[15px] text-muted pt-5">
          <span>{String(filteredItems.length).padStart(2, '0')} visuals</span>
          <span>Tap any image or tour to view full screen</span>
        </div>
      </div>

      {/* Obsidian Fullscreen Gallery Lightbox */}
      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={viewerRef}
            className="theme-ink fixed inset-0 z-[300] bg-canvas/95 flex items-center justify-center p-4 pt-20 pb-16 sm:p-[60px_6vw]"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeViewer}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close viewer"
              className="fixed top-5 right-6 z-30 w-12 h-12 rounded-full border border-white/35 bg-transparent text-cream hover:bg-white hover:text-ink flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous item"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full border border-white/35 bg-white/10 text-cream hover:bg-white hover:text-ink flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next item"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full border border-white/35 bg-white/10 text-cream hover:bg-white hover:text-ink flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              className="w-full max-w-5xl flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {activeItem.type === 'video' ? (
                <div className="w-full aspect-video overflow-hidden bg-black">
                  {activeItem.hlsSrc || activeItem.videoSrc ? (
                    <HlsVideoPlayer
                      hlsSrc={activeItem.hlsSrc}
                      mp4Src={activeItem.videoSrc}
                      poster={activeItem.src}
                      title={activeItem.title}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <iframe
                      title={activeItem.title}
                      src={activeItem.embedUrl}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
              ) : (
                <img
                  src={activeItem.image || activeItem.src}
                  alt={activeItem.title}
                  decoding="async"
                  className="max-w-full max-h-[74dvh] object-contain"
                />
              )}
              <div className="mt-4 text-center text-cream text-[15px]">
                {activeItem.title} · {activeIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
