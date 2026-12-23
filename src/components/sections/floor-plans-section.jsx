import React, { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, Maximize2, X, ArrowUpRight, FileText, Download } from 'lucide-react';
import { MotionCard, ScrollScaleFrame } from '../ui/motion-primitives';
import { PROJECT_INFO, RESIDENCE_BLUEPRINTS } from '../../data/artefino.data';
import { useModalBehavior } from '../../hooks/use-modal-behavior';

export default function FloorPlansSection({ onOpenBrochure }) {
  const [activePlanId, setActivePlanId] = useState(RESIDENCE_BLUEPRINTS[0].id);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activePlan = RESIDENCE_BLUEPRINTS.find((p) => p.id === activePlanId) || RESIDENCE_BLUEPRINTS[0];

  const handlePlanChange = (id) => {
    if (id === activePlanId) return;
    setActivePlanId(id);
    setZoom(1);
  };

  const zoomDialogRef = useRef(null);
  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);
  useModalBehavior(isFullscreen, closeFullscreen, {
    containerRef: zoomDialogRef,
    onKeyDown: (event) => {
      if (event.key === '+' || event.key === '=') setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))));
      if (event.key === '-') setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
    },
  });

  return (
    <section id="floor-plans" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell space-y-12">
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif font-normal text-[clamp(36px,4.6vw,58px)] leading-[1.05] text-fg mt-3.5 mb-0">
              Floor plans &amp; <em className="text-accent font-medium">4 BHK unit plans</em>
            </h2>
          </div>
          <p className="max-w-[440px] text-muted text-base m-0 leading-relaxed">
            Inspect verified brochure plans — Unit Plans Type A, B &amp; C alongside the 43,200 sq. ft. First Floor Podium, Typical Floor, Ground Floor, and Basement Parking.
          </p>
        </div>

        {/* 2-Col Floor Grid with Scroll Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start">
          {/* Left Real Brochure Blueprint Card */}
          <ScrollScaleFrame className="bg-surface border border-line p-4 sm:p-[18px]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div
                className="inline-flex flex-wrap gap-1 bg-canvas border border-line rounded-full p-1"
                role="group"
                aria-label="Floor and unit plan selector"
              >
                {RESIDENCE_BLUEPRINTS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={activePlanId === plan.id}
                    onClick={() => handlePlanChange(plan.id)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-[15px] sm:text-xs font-semibold transition-colors cursor-pointer ${activePlanId === plan.id
                      ? 'bg-accent-soft text-on-accent'
                      : 'text-muted hover:text-fg'
                      }`}
                  >
                    {plan.tabLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-canvas hover:border-accent text-[15px] font-normal text-fg transition-colors cursor-pointer shrink-0"
                aria-label="Zoom fullscreen plan"
              >
                <Maximize2 className="w-3.5 h-3.5 text-accent-soft" />
                <span>Zoom Plan</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              aria-label={`Open ${activePlan.title} in fullscreen zoom`}
              className="relative w-full aspect-[16/9] sm:aspect-[4/3] overflow-hidden bg-white block cursor-zoom-in focus:outline-none border border-line"
            >
              <img
                src={activePlan.image}
                alt={activePlan.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain bg-white"
              />
            </button>

            <small className="block text-center text-muted text-[15px] mt-3">
              {activePlan.subtitle} — click drawing to inspect dimensions in fullscreen zoom
            </small>
          </ScrollScaleFrame>

          {/* Right Room Details Panel */}
          <div>
            <h3 className="font-serif font-normal text-[clamp(30px,3.2vw,42px)] leading-[1.08] text-fg mt-3.5 mb-2.5">
              {activePlan.title}
            </h3>
            <p className="text-base text-muted leading-relaxed m-0">
              {activePlan.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
              {activePlan.roomDimensions.map((dim, idx) => (
                <MotionCard
                  key={dim.label}
                  delay={idx * 0.04}
                  hoverY={-3}
                  className="bg-surface border border-line hover:border-accent px-[18px] py-3.5 transition-colors"
                >
                  <span className="block text-[15px] text-muted mb-0.5">
                    {dim.label}
                  </span>
                  <strong className="text-base font-normal text-fg">{dim.size}</strong>
                </MotionCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/book-site-visit"
                onClick={(e) => {
                  const el = document.getElementById('site-visit');
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="inline-flex items-center justify-center gap-2.5 px-[26px] py-[15px] rounded-full border border-accent bg-accent hover:bg-accent-hover hover:border-accent-hover text-on-accent text-[15px] font-normal transition-all group"
              >
                <span>Schedule Site Visit</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="inline-flex items-center justify-center gap-2 px-[22px] py-[15px] rounded-full border border-line bg-surface hover:border-accent-soft text-fg text-[15px] font-normal transition-colors"
              >
                <Download className="w-4 h-4 text-accent-soft" />
                <span>Download PDF Plans</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="inline-flex items-center justify-center gap-2 px-[20px] py-[15px] rounded-full border border-line bg-surface hover:border-accent text-fg text-[15px] font-normal transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-accent-soft" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Blueprint Zoom Modal */}
      {isFullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="modal-backdrop-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsFullscreen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePlan.title} Fullscreen Preview`}
          >
            <div
              ref={zoomDialogRef}
              className="relative w-full max-w-6xl bg-fg/[0.05] border border-line overflow-hidden flex flex-col max-h-[92dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-fg/[0.04] border-b border-line">
                <div>
                  <span className="text-[15px] font-sans font-normal text-accent block">
                    ARTEFINO | THALTEJ • OFFICIAL BROCHURE PLAN
                  </span>
                  <h4 className="text-base font-serif font-normal text-fg">{activePlan.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                    disabled={zoom <= 1}
                    className="w-9 h-9 grid place-items-center rounded-full bg-fg/[0.05] border border-line text-fg hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-[15px] font-normal px-1 min-w-[3.25rem] text-center tabular-nums" aria-live="polite">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
                    disabled={zoom >= 3}
                    className="w-9 h-9 grid place-items-center rounded-full bg-fg/[0.05] border border-line text-fg hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(false)}
                    className="w-9 h-9 grid place-items-center rounded-full bg-accent-soft text-on-accent hover:bg-accent-hover cursor-pointer ml-1"
                    aria-label="Close fullscreen preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto overscroll-contain p-4 sm:p-6 bg-fg/[0.04] flex">
                {/* Width-based zoom keeps every edge of the drawing reachable by scrolling */}
                <div
                  style={{ width: `${zoom * 100}%`, maxWidth: zoom > 1 ? 'none' : undefined }}
                  className="m-auto shrink-0 max-w-5xl transition-[width] duration-200 bg-white overflow-hidden border border-line"
                >
                  <img
                    src={activePlan.image}
                    alt={activePlan.title}
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.getElementById('modal-root') || document.body
        )}
    </section>
  );
}
