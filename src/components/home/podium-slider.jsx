import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { assetUrl } from '../../utils/asset-url';

const SLIDES = [
  { src: 'stories/foyer-lobby.webp', name: 'Grand Entrance Foyer', note: 'Block A 16′-9″ × 9′-9″ · Block B 22′-6″ × 10′-3″', ratio: 1.7 },
  { src: 'stories/living-pooja.webp', name: 'Full Height Glass Windows', note: 'Drawing 11′-0″ × 18′-0″ & Pooja', ratio: 1.6 },
  { src: 'stories/balcony-view.webp', name: 'Wide Balcony', note: '11′-0″ × 5′-0″ with airy surround', ratio: 1.6 },
  { src: 'stories/kitchen-living.webp', name: 'L-Shape Kitchen Space', note: '10′-0″ × 13′-0″ + Wash Yard', ratio: 1.6 },
  { src: 'stories/master-bedroom.webp', name: 'Walk-In Wardrobe Space', note: 'All bedrooms with standing balconies', ratio: 1.6 },
  { src: 'stories/facade-balcony.webp', name: 'A Rare Route to Quiet Luxury', note: '3 BHK Palatial Living & 4 BHK Duplex', ratio: 1.87 },
  { src: 'stories/urvashi-seated.webp', name: 'Endorsed by Urvashi Rautela', note: '“Most incredible story I came across.”', ratio: 0.72 },
];

/**
 * Draggable gallery on Smooothy showcasing THE STORIES spaces and brochure highlights.
 */
export default function PodiumSlider() {
  const railRef = useRef(null);
  const sliderRef = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let disposed = false;
    let frame = 0;
    let observer;

    import('smooothy').then(({ default: Core }) => {
      if (disposed) return;
      rail.scrollLeft = 0;
      rail.classList.add('is-live');
      const photos = [...rail.querySelectorAll('img')];
      const slider = new Core(rail, {
        infinite: true,
        snap: true,
        variableWidth: true,
        scrollInput: false,
        lerpFactor: 0.14,
        dragSensitivity: 0.006,
        onSlideChange: (index) => setCurrent(((index % SLIDES.length) + SLIDES.length) % SLIDES.length),
      });
      sliderRef.current = slider;
      slider.goToIndex(0);

      const tick = () => {
        slider.update();
        const middle = window.innerWidth / 2;
        const boxes = slider.items.map((item) => item.getBoundingClientRect());
        boxes.forEach((box, i) => {
          if (box.right < -200 || box.left > window.innerWidth + 200) return;
          const shift = (box.left + box.width / 2 - middle) / window.innerWidth;
          photos[i].style.transform = `translate3d(${shift * -7}%, 0, 0) scale(1.16)`;
        });
        frame = requestAnimationFrame(tick);
      };
      observer = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      }, { rootMargin: '200px' });
      observer.observe(rail);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      sliderRef.current?.destroy();
      sliderRef.current = null;
      rail.classList.remove('is-live');
    };
  }, []);

  const step = (direction) => {
    const slider = sliderRef.current;
    if (slider) {
      if (direction > 0) slider.goToNext();
      else slider.goToPrev();
      return;
    }
    const next = Math.max(0, Math.min(SLIDES.length - 1, current + direction));
    const rail = railRef.current;
    rail.scrollTo({ left: rail.children[next].offsetLeft - rail.children[0].offsetLeft });
    setCurrent(next);
  };

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section className="podium theme-ink chapter" data-tone="ink" aria-roledescription="carousel" aria-label="Spaces and highlights">
      <div className="shell podium-head">
        <h2 className="type-title">Quiet luxury, authored in every detail.</h2>
        <div className="podium-controls">
          <button type="button" onClick={() => step(-1)} aria-label="Previous space">
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next space">
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="podium-rail"
        role="group"
        tabIndex={0}
        aria-label="Use the left and right arrow keys to browse"
        onKeyDown={onKeyDown}
      >
        {SLIDES.map((slide) => (
          <figure key={slide.name} className="podium-slide" style={{ '--ratio': slide.ratio }}>
            <div className="podium-photo">
              <img
                src={assetUrl(`/images/${slide.src}`)}
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
                style={
                  slide.ratio < 1
                    ? { objectPosition: '50% 18%' }
                    : slide.src.includes('foyer-lobby')
                      ? { objectPosition: '82% 50%' }
                      : undefined
                }
              />
            </div>
            <figcaption>
              <span>{slide.name}</span>
              <span>{slide.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">{SLIDES[current].name}</p>
      <div className="shell podium-foot">
        <Link href="/amenities" className="link-draw type-lead">See all amenities &amp; highlights</Link>
      </div>
    </section>
  );
}
