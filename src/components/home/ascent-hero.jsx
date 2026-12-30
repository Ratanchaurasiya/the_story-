import React, { useRef, useState } from 'react';
import { cubicBezier, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import BrandLogo from '../brand/brand-logo';
import Signature from '../brand/signature';
import { assetUrl } from '../../utils/asset-url';
import { scrollToTarget } from '../../utils/smooth-scroll';

const SLAB = 12;
const STEP = 100 + SLAB;
const travel = cubicBezier(0.6, 0, 0.3, 1);

const SCENES = [
  {
    id: 'arrival',
    label: 'Arrival',
    at: 0.25,
    image: '/images/stories/foyer-lobby.webp',
    alt: 'Grand entrance foyer at THE STORIES with travertine walls and dual lifts',
    focus: '82% 50%',
    title: 'A quieter world begins here.',
    text: 'Grand entrance foyers in Blocks A & B, Indoor Game (32′-0″ × 24′-8″), and Gym on the ground floor.',
  },
  {
    id: 'facade',
    label: 'Facade',
    at: 0.37,
    image: '/images/stories/facade-balcony.webp',
    alt: 'Brick and glass balcony facade of THE STORIES',
    focus: '50% 50%',
    title: 'A rare route to quiet luxury.',
    text: 'Only 26 exclusive residences across Blocks A & B — just 2 units on each floor.',
  },
  {
    id: 'living',
    label: 'Living',
    at: 0.49,
    image: '/images/stories/living-pooja.webp',
    alt: 'Living and dining room with full-height glass windows and pooja backdrop',
    focus: '50% 50%',
    title: 'Full-height glass & natural light.',
    text: 'Drawing room (11′-0″ × 18′-0″), dining axis, and dedicated pooja space bathed in daylight.',
  },
  {
    id: 'balcony',
    label: 'Balcony',
    at: 0.61,
    image: '/images/stories/balcony-view.webp',
    alt: 'Wide sit-out balcony with airy surround overlooking green avenues',
    focus: '50% 50%',
    title: 'Wide balcony with airy surround.',
    text: 'Generous 11′-0″ × 5′-0″ balcony overlooking tree-lined avenues with 5 temples & Jain derasars nearby.',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    at: 0.73,
    image: '/images/stories/kitchen-living.webp',
    alt: 'L-shape kitchen seamlessly connected to dining and living area',
    focus: '50% 50%',
    title: 'L-shape kitchen & living flow.',
    text: '10′-0″ × 13′-0″ ergonomic L-shape kitchen with granite platform, SS sink, and wash yard.',
  },
  {
    id: 'bedroom',
    label: 'Suites',
    at: 0.85,
    image: '/images/stories/master-bedroom.webp',
    alt: 'Master bedroom with dedicated wardrobe walk-in space and standing balcony',
    focus: '50% 50%',
    title: 'Walk-in wardrobe & standing balconies.',
    text: 'Every bedroom features dedicated walk-in wardrobe space and its own standing balcony.',
  },
  {
    id: 'elevation',
    label: 'Naranpura',
    at: 0.97,
    image: '/images/stories/elevation-day.webp',
    alt: 'THE STORIES full front elevation in daylight',
    focus: '50% 50%',
    title: 'More than a landmark. It’s a promise.',
    text: 'Beside Shree Natvar Pushti Sadan Haveli, near Veer Savarkar Sports Complex, Naranpura.',
  },
];

// 7 dedicated scroll stages from ride 0 (01 / 07) to ride 6 (07 / 07)
const RIDE_STOPS = [
  0.22, 0.27,
  0.34, 0.39,
  0.46, 0.51,
  0.58, 0.63,
  0.70, 0.75,
  0.82, 0.87,
  0.94, 0.98,
];
const RIDE_VALUES = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6];

function Scene({ scene, index, ride }) {
  const drift = useTransform(ride, (v) => `${Math.max(-1, Math.min(1, index - v)) * SLAB}svh`);

  return (
    <article className="ascent-scene" style={{ top: `${-index * STEP}svh` }}>
      <div className="ascent-window">
        <motion.div className="ascent-photo" style={{ y: drift }}>
          <img
            src={assetUrl(scene.image)}
            alt={scene.alt}
            width="1920"
            height="1200"
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'low'}
            style={{ objectPosition: scene.focus }}
          />
        </motion.div>
        <div className="ascent-shade" />
      </div>
      <div className="ascent-copy">
        <h2 className="type-title">{scene.title}</h2>
        <p className="type-lead">{scene.text}</p>
      </div>
      {index > 0 && <div className="ascent-slab" aria-hidden="true" />}
    </article>
  );
}

/**
 * Home opening. The dusk tower holds the screen, its centre opens like lift doors, and
 * scrolling rides sequentially through 7 architectural images (01 / 07 to 07 / 07).
 */
export default function AscentHero() {
  const trackRef = useRef(null);
  const stopsRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  const zoom = useTransform(p, [0, 0.2], [1, 1.55]);
  const titleY = useTransform(p, [0.01, 0.1], ['0%', '-60%']);
  const titleOpacity = useTransform(p, [0.02, 0.08], [1, 0]);
  const doorsOpacity = useTransform(p, [0.04, 0.075], [0, 1]);
  const doors = useTransform(p, [0.05, 0.2], [1, 0], { ease: travel });
  const doorsClip = useTransform(
    doors,
    (k) => `inset(${24 * k}% calc((50% - 2.8svh) * ${k}) ${25.5 * k}% calc((50% - 4.2svh) * ${k}))`,
  );
  const ride = useTransform(p, RIDE_STOPS, RIDE_VALUES, { ease: travel });
  const rideY = useTransform(ride, (v) => `${v * STEP}svh`);
  const panelOpacity = useTransform(p, [0.18, 0.23], [0, 1]);

  useMotionValueEvent(ride, 'change', (v) => {
    const active = Math.max(0, Math.min(SCENES.length - 1, Math.round(v)));
    setActiveIndex(active);
    stopsRef.current?.querySelectorAll('button').forEach((button, i) => {
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  });

  const goTo = (at) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + at * (track.offsetHeight - window.innerHeight), { duration: 1.4 });
  };

  const currentLabel = String(activeIndex + 1).padStart(2, '0');
  const totalLabel = String(SCENES.length).padStart(2, '0');

  return (
    <section ref={trackRef} className="ascent-track theme-ink" data-tone="ink" aria-label="THE STORIES, 7 architectural chapters">
      <h1 className="sr-only">THE STORIES: 3 BHK Palatial Living &amp; 4 BHK Duplex in Naranpura, Ahmedabad</h1>
      <div className="ascent-stage">
        <div className="ascent-opening">
          <motion.img
            src={assetUrl('/images/stories/elevation-dusk.webp')}
            alt="THE STORIES towers at dusk in Naranpura, Ahmedabad"
            width="1920"
            height="1202"
            fetchPriority="high"
            className="ascent-dusk"
            style={{ scale: zoom }}
          />
          <div className="ascent-dusk-shade" />
          <motion.div className="ascent-title" style={{ y: titleY, opacity: titleOpacity }}>
            <BrandLogo animate decorative className="ascent-wordmark" />
            <div className="ascent-title-side">
              <Signature write delay={1.7} className="ascent-signature" />
              <p className="type-lead">3 BHK Palatial Living &amp; 4 BHK Duplex · Naranpura, Ahmedabad.</p>
            </div>
          </motion.div>
        </div>

        <motion.div className="ascent-ride" style={{ clipPath: doorsClip, opacity: doorsOpacity }}>
          <motion.div className="ascent-strip" style={{ y: rideY }}>
            {SCENES.map((scene, index) => (
              <Scene key={scene.id} scene={scene} index={index} ride={ride} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="ascent-panel" style={{ opacity: panelOpacity }}>
          <div ref={stopsRef} className="ascent-stops">
            {SCENES.map((scene, index) => (
              <button
                key={scene.id}
                type="button"
                aria-current={index === 0 ? 'true' : undefined}
                onClick={() => goTo(scene.at)}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <div className="ascent-floor" aria-live="polite" aria-label={`Image ${currentLabel} of ${totalLabel}`}>
            <span>{currentLabel}</span>
            <span className="ascent-floor-total"> / {totalLabel}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
