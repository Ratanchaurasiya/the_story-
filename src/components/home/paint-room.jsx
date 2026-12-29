import React, { useCallback, useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../utils/asset-url';
import BrushStroke from '../brand/brush-stroke';

const COLS = 24;
const ROWS = 14;
const DONE_AT = 0.58;
const BRISTLES = 64;

// Each bristle has its own reach, weight and dryness so strokes end in a ragged, painted edge
const makeBristles = () =>
  Array.from({ length: BRISTLES }, (_, i) => {
    const offset = (i / (BRISTLES - 1)) * 2 - 1;
    const edge = Math.abs(offset);
    const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const n = Math.abs(noise);
    return { offset: offset + (n - 0.5) * 0.06, width: 0.045 + n * 0.05, alpha: edge > 0.86 ? 0.4 + n * 0.5 : 1, dry: edge > 0.6 ? n : 0 };
  });

function coverRect(image, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  return [(width - w) / 2, (height - h) / 2, w, h];
}

/**
 * The bare sample home with a brush in your hand: strokes reveal the furnished home beneath.
 * Mouse paints on move, touch paints on sideways drags (vertical drags still scroll the page),
 * and the button does the same job for keyboards and assistive tech.
 */
export default function PaintRoom() {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const engineRef = useRef(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const mask = document.createElement('canvas');
    const maskCtx = mask.getContext('2d');
    const bristles = makeBristles();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const photo = new Image();
    const covered = new Set();
    let width = 0;
    let height = 0;
    let last = null;
    let angle = 0;
    let fresh = true;
    let raf = 0;
    let runner = 0;
    let complete = false;
    let touched = false;
    let ready = false;
    let inView = false;
    let greeted = false;

    const paint = () => {
      raf = 0;
      if (!ready || !width) return;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);
      if (complete) {
        ctx.drawImage(photo, ...coverRect(photo, width, height));
        return;
      }
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = 'source-in';
      ctx.drawImage(photo, ...coverRect(photo, width, height));
    };
    const requestPaint = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const radius = () => Math.max(width * 0.075, 46);

    const finish = () => {
      if (complete) return;
      complete = true;
      setFinished(true);
      requestPaint();
    };

    const strokeTo = (x, y) => {
      if (complete) return;
      if (!last) {
        last = { x, y };
        fresh = true;
        return;
      }
      const from = last;
      const dx = x - from.x;
      const dy = y - from.y;
      const length = Math.hypot(dx, dy);
      if (length < 2) return;
      const r = radius();
      // The bristles trail behind the hand: they turn gradually, so curves stay one clean ribbon
      const heading = Math.atan2(dy, dx) + Math.PI / 2;
      const turn = Math.atan2(Math.sin(heading - angle), Math.cos(heading - angle));
      const before = fresh ? heading : angle;
      angle = fresh ? heading : angle + turn * Math.min(1, length / (r * 1.6));
      fresh = false;
      const [ax, ay] = [Math.cos(before), Math.sin(before)];
      const [nx, ny] = [Math.cos(angle), Math.sin(angle)];
      maskCtx.lineCap = 'round';
      maskCtx.strokeStyle = '#fff';
      for (const b of bristles) {
        if (b.dry > 0.5 && Math.random() < 0.45) continue;
        maskCtx.globalAlpha = b.alpha;
        maskCtx.lineWidth = Math.max(1.5, b.width * r);
        maskCtx.beginPath();
        const o = b.offset * r;
        maskCtx.moveTo(from.x + ax * o, from.y + ay * o);
        maskCtx.lineTo(x + nx * o, y + ny * o);
        maskCtx.stroke();
      }
      maskCtx.globalAlpha = 1;
      last = { x, y };

      const reach = r * 0.8;
      for (let c = Math.floor(((x - reach) / width) * COLS); c <= ((x + reach) / width) * COLS; c += 1) {
        for (let row = Math.floor(((y - reach) / height) * ROWS); row <= ((y + reach) / height) * ROWS; row += 1) {
          if (c >= 0 && row >= 0 && c < COLS && row < ROWS) covered.add(row * COLS + c);
        }
      }
      requestPaint();
      if (!runner && covered.size / (COLS * ROWS) >= DONE_AT) sweep();
    };

    const run = (duration, point, onEnd) => {
      cancelAnimationFrame(runner);
      const start = performance.now();
      last = null;
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const { x, y } = point(eased);
        strokeTo(x * width, y * height);
        if (t < 1) runner = requestAnimationFrame(step);
        else {
          runner = 0;
          last = null;
          onEnd?.();
        }
      };
      runner = requestAnimationFrame(step);
    };

    // Rolls the brush across the whole wall in overlapping passes, then settles on the photo
    const sweep = () => {
      if (reduced) {
        finish();
        return;
      }
      const passes = Math.ceil(height / (radius() * 1.35));
      run(
        1500,
        (t) => {
          const at = t * passes;
          const row = Math.min(passes - 1, Math.floor(at));
          const along = at - row;
          return { x: row % 2 ? 1.05 - along * 1.1 : -0.05 + along * 1.1, y: (row + 0.5 + (along - 0.5) * 0.35) / passes };
        },
        finish,
      );
    };

    const reset = () => {
      cancelAnimationFrame(runner);
      runner = 0;
      complete = false;
      last = null;
      covered.clear();
      maskCtx.clearRect(0, 0, mask.width, mask.height);
      setFinished(false);
      requestPaint();
    };

    const resize = () => {
      const rect = frame.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(rect.width * ratio);
      const h = Math.round(rect.height * ratio);
      if (w === width && h === height) return;
      const keep = document.createElement('canvas');
      keep.width = Math.max(1, mask.width);
      keep.height = Math.max(1, mask.height);
      keep.getContext('2d').drawImage(mask, 0, 0);
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      mask.width = w;
      mask.height = h;
      maskCtx.drawImage(keep, 0, 0, w, h);
      requestPaint();
    };

    const move = (event) => {
      const rect = frame.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!ready || complete) return;
      if (!touched) {
        touched = true;
        cancelAnimationFrame(runner);
        runner = 0;
        last = null;
      }
      if (runner) return;
      const next = { x: (x / rect.width) * width, y: (y / rect.height) * height };
      strokeTo(next.x, next.y);
    };
    const lift = () => {
      if (!runner) last = null;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(frame);

    // One opening stroke, once the room is in view and its finished photo has arrived
    const greet = () => {
      if (greeted || !ready || !inView || touched || reduced) return;
      greeted = true;
      run(1700, (t) => ({ x: 0.2 + t * 0.62, y: 0.62 - Math.sin(t * Math.PI * 1.15) * 0.3 }));
    };

    // Load the finished photo as the section approaches
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        photo.src = assetUrl('/images/stories/elevation-dusk.webp');
        photo.decode().then(() => {
          ready = true;
          requestPaint();
          greet();
        }, () => {});
      },
      { rootMargin: '1000px 0px' },
    );
    loader.observe(frame);
    const greeter = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.45;
        greet();
      },
      { threshold: [0.44, 0.46] },
    );
    greeter.observe(frame);

    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerleave', lift);
    frame.addEventListener('pointerup', lift);
    frame.addEventListener('pointercancel', lift);
    engineRef.current = {
      sweep: () => {
        touched = true;
        if (ready) sweep();
      },
      reset,
    };

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(runner);
      resizeObserver.disconnect();
      loader.disconnect();
      greeter.disconnect();
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', lift);
      frame.removeEventListener('pointerup', lift);
      frame.removeEventListener('pointercancel', lift);
      engineRef.current = null;
    };
  }, []);

  const toggle = useCallback(() => {
    if (finished) engineRef.current?.reset();
    else engineRef.current?.sweep();
  }, [finished]);

  return (
    <section className="paint">
      <div className="shell paint-head">
        <h2 className="type-title">Daylight to dusk. Brush to reveal the evening glow.</h2>
        <button type="button" className="btn btn-line" onClick={toggle}>
          {finished ? 'Return to daylight' : 'Reveal twilight elevation'}
        </button>
      </div>
      <div ref={frameRef} className={`paint-frame ${finished ? 'is-finished' : ''}`}>
        <img
          src={assetUrl('/images/stories/elevation-day.webp')}
          alt="THE STORIES front elevation in daylight"
          width="1920"
          height="1201"
          loading="lazy"
          decoding="async"
        />
        <canvas ref={canvasRef} aria-hidden="true" />
        <span ref={cursorRef} className="paint-cursor" aria-hidden="true">
          <BrushStroke />
        </span>
      </div>
      <p className="shell paint-note type-small" aria-live="polite">
        {finished
          ? 'THE STORIES twilight elevation — warm brick framing, glass balconies, and 26 exclusive residences.'
          : 'Move across the elevation to transition from morning daylight to evening illumination.'}
      </p>
    </section>
  );
}
