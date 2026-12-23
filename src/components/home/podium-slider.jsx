import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { assetUrl } from '../../utils/asset-url';

const SLIDES = [
  { src: 'home/pool.webp', name: 'The pool', note: 'With a kids’ pool and timber deck', ratio: 1.29 },
  { src: 'artefino-theatre.webp', name: 'Private theatre', note: '34′ × 23′3″', ratio: 0.667 },
  { src: 'artefino-indoor-games.webp', name: 'Games lounge', note: 'Billiards, carrom and board games', ratio: 1.6 },
  { src: 'artefino-cafeteria.webp', name: 'Café', note: '36′8″ × 36′', ratio: 0.655 },
  { src: 'artefino-pavilion-lounge.webp', name: 'Garden pavilion', note: 'On the first-floor podium', ratio: 1.6 },
  { src: 'artefino-salon.webp', name: 'Spa and salon', note: '36′3″ × 25′', ratio: 0.667 },
  { src: 'artefino-aerobics.webp', name: 'Aerobics studio', note: 'Opens to the yoga lawn', ratio: 1.396 },
  { src: 'artefino-banquet.webp', name: 'Banquet hall', note: '36′3″ × 55′9″, with a lawn', ratio: 1.6 },
  { src: 'artefino-toddlers.webp', name: 'Toddlers’ room', note: '22′4″ × 34′4″', ratio: 1.4 },
  { src: 'artefino-guest-suite.webp', name: 'Guest suites', note: 'For family who stay over', ratio: 1.4 },
];

/**
 * Draggable gallery on Smooothy. Until it loads, and with reduced motion, it is an ordinary
 * sideways-scrolling row; the buttons and arrow keys work either way.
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
    <section className="podium theme-ink chapter" data-tone="ink" aria-roledescription="carousel" aria-label="Podium and clubhouse">
      <div className="shell podium-head">
        <h2 className="type-title">Forty places to be, without leaving home.</h2>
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
              <img src={assetUrl(`/images/${slide.src}`)} alt="" loading="lazy" decoding="async" draggable="false" />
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
        <Link to="/amenities" className="link-draw type-lead">See all the amenities</Link>
      </div>
    </section>
  );
}
