import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import HlsVideoPlayer from './hls-video-player';
import { useModalBehavior } from '../../hooks/use-modal-behavior';

function withAutoplay(embedUrl = '') {
  if (!embedUrl) return embedUrl;
  if (/[?&]autoplay=/.test(embedUrl)) return embedUrl;
  return `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`;
}

/**
 * Shared cinema-style video viewer used by the home showcase, sample house page and brochure
 * section. Plays local HLS/MP4 films or a YouTube embed, with Escape/backdrop close, scroll lock
 * and focus management.
 */
export default function VideoLightbox({ video, onClose }) {
  const dialogRef = useRef(null);
  useModalBehavior(Boolean(video), onClose, { containerRef: dialogRef });

  if (!video || typeof document === 'undefined') return null;

  const hasLocalSource = Boolean(video.hlsSrc || video.videoSrc);

  return createPortal(
    <div
      ref={dialogRef}
      className="theme-ink fixed inset-0 z-[300] bg-canvas/95 flex items-center justify-center p-4 pt-20 sm:p-10 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="theme-ink fixed top-4 right-4 sm:top-5 sm:right-6 z-30 w-12 h-12 rounded-full border border-white/35 bg-canvas/60 text-cream hover:bg-white hover:text-ink flex items-center justify-center cursor-pointer transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
      <div
        className="w-full max-w-5xl aspect-video max-h-[80dvh] overflow-hidden bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        {hasLocalSource ? (
          <HlsVideoPlayer
            hlsSrc={video.hlsSrc}
            mp4Src={video.videoSrc}
            poster={video.thumbnailUrl || video.src}
            title={video.title}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain bg-black"
          />
        ) : (
          <iframe
            title={video.title}
            src={withAutoplay(video.embedUrl)}
            className="w-full h-full border-0 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>,
    document.getElementById('modal-root') || document.body,
  );
}
