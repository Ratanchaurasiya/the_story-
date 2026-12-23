import React, { useRef } from 'react';
import { cubicBezier, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import BrandLogo from '../brand/brand-logo';
import Signature from '../brand/signature';
import { assetUrl } from '../../utils/asset-url';
import { scrollToTarget } from '../../utils/smooth-scroll';

const SLAB = 12; // height of the floor slab between two scenes, in svh
const STEP = 100 + SLAB;
const travel = cubicBezier(0.6, 0, 0.3, 1);

const SCENES = [
  {
    id: 'ground',
    label: 'Ground',
    at: 0.3,
    image: '/images/home/arrival-fountain.webp',
    alt: 'The arrival court at dusk, with a sculpted fountain beneath a lit tree',
    focus: '32% 50%',
    title: 'Come home slowly.',
    text: 'A 25-foot entry, water, and one tree lit from below. The cars stay on this floor.',
  },
  {
    id: 'podium',
    label: 'Podium',
    at: 0.52,
    image: '/images/home/courtyard-pond.webp',
    alt: 'Lily pond, fountains and shaded seating on the landscaped podium',
    focus: '38% 50%',
    title: 'One floor up, no traffic.',
    text: '43,200 sq. ft. of water, lawn and shade, kept for people on foot.',
  },
  {
    id: 'home',
    label: 'Home',
    at: 0.74,
    image: '/images/home/living.webp',
    alt: 'Living room of the furnished sample home, with an oval cove-lit ceiling and a suspended fireplace',
    focus: '42% 50%',
    title: 'Then your own door.',
    text: 'Four bedrooms, two living areas, and only one other home on the floor.',
  },
  {
    id: 'sky',
    label: 'Sky',
    at: 1,
    aerial: true,
    image: '/images/home/aerial-master.webp',
    alt: 'Artefino from above: nine towers around a central lawn and pool',
    title: 'Room to look out.',
    text: 'The towers stand back from each other, so the middle belongs to the garden.',
  },
];

const FLOOR_STOPS = [0.36, 0.45, 0.58, 0.68, 0.8, 0.88];
const FLOOR_VALUES = [0, 1, 1, 7, 7, 11];

function Scene({ scene, index, ride, progress }) {
  const drift = useTransform(ride, (v) => `${Math.max(-1, Math.min(1, index - v)) * SLAB}svh`);
  const line = useTransform(progress, [0.89, 0.97], [0, 1]);
  const feet = useTransform(line, (v) => Math.round(v * 350));

  return (
    <article className="ascent-scene" style={{ top: `${-index * STEP}svh` }}>
      <div className="ascent-window">
      <motion.div className={`ascent-photo ${scene.aerial ? 'ascent-aerial' : ''}`} style={{ y: scene.aerial ? 0 : drift }}>
        <img
          src={assetUrl(scene.image)}
          alt={scene.alt}
          width="1724"
          height="860"
          decoding="async"
          fetchPriority="low"
          style={{ objectPosition: scene.focus }}
        />
        {scene.aerial && (
          <svg viewBox="0 0 1725 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 w-full h-full text-cream">
            <motion.path d="M436 556H1296" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ pathLength: line }} />
            <motion.path d="M436 536v40M1296 536v40" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ opacity: line }} />
          </svg>
        )}
      </motion.div>
      <div className="ascent-shade" />
      </div>
      {scene.aerial && (
        <p className="ascent-measure" aria-label="350 feet between towers">
          <motion.span aria-hidden="true">{feet}</motion.span>
          <span aria-hidden="true"> ft</span>
        </p>
      )}
      <div className="ascent-copy">
        <h2 className="type-title">{scene.title}</h2>
        <p className="type-lead">{scene.text}</p>
      </div>
      {index > 0 && <div className="ascent-slab" aria-hidden="true" />}
    </article>
  );
}

/**
 * Home opening. The dusk tower holds the screen, its lit stair core opens like lift doors, and
 * scrolling rides up through the building: ground, podium, home, sky.
 * With reduced motion the same scenes are simply stacked (see .ascent-* in home.css).
 */
export default function AscentHero() {
  const trackRef = useRef(null);
  const stopsRef = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  const zoom = useTransform(p, [0, 0.27], [1, 1.55]);
  const titleY = useTransform(p, [0.01, 0.12], ['0%', '-60%']);
  const titleOpacity = useTransform(p, [0.03, 0.1], [1, 0]);
  const doorsOpacity = useTransform(p, [0.045, 0.085], [0, 1]);
  const doors = useTransform(p, [0.06, 0.25], [1, 0], { ease: travel });
  // Closed position matches the lit stair core of the middle tower in the dusk render
  const doorsClip = useTransform(
    doors,
    (k) => `inset(${24 * k}% calc((50% - 2.8svh) * ${k}) ${25.5 * k}% calc((50% - 4.2svh) * ${k}))`,
  );
  const ride = useTransform(p, [0.34, 0.47, 0.56, 0.69, 0.78, 0.9], [0, 1, 1, 2, 2, 3], { ease: travel });
  const rideY = useTransform(ride, (v) => `${v * STEP}svh`);
  const floor = useTransform(p, FLOOR_STOPS, FLOOR_VALUES);
  const floorText = useTransform(floor, (v) => (v < 0.5 ? 'G' : String(Math.round(v))));
  const panelOpacity = useTransform(p, [0.24, 0.3], [0, 1]);

  useMotionValueEvent(ride, 'change', (v) => {
    const active = Math.round(v);
    stopsRef.current?.querySelectorAll('button').forEach((button, i) => {
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  });

  const goTo = (at) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + at * (track.offsetHeight - window.innerHeight), { duration: 1.8 });
  };

  return (
    <section ref={trackRef} className="ascent-track theme-ink" data-tone="ink" aria-label="Artefino, from the ground up">
      <h1 className="sr-only">Artefino: four-bedroom homes in Thaltej, Ahmedabad, by Sheladia Pushp</h1>
      <div className="ascent-stage">
        <div className="ascent-opening">
          <motion.img
            src={assetUrl('/images/artefino-hero-dusk.webp')}
            alt="The Artefino towers at dusk, their stair cores lit amber"
            width="1723"
            height="859"
            fetchPriority="high"
            className="ascent-dusk"
            style={{ scale: zoom }}
          />
          <div className="ascent-dusk-shade" />
          <motion.div className="ascent-title" style={{ y: titleY, opacity: titleOpacity }}>
            <BrandLogo animate decorative className="ascent-wordmark" />
            <div className="ascent-title-side">
              <Signature write delay={1.7} className="ascent-signature" />
              <p className="type-lead">Four-bedroom homes in Thaltej, Ahmedabad.</p>
            </div>
          </motion.div>
        </div>

        <motion.div className="ascent-ride" style={{ clipPath: doorsClip, opacity: doorsOpacity }}>
          <motion.div className="ascent-strip" style={{ y: rideY }}>
            {SCENES.map((scene, index) => (
              <Scene key={scene.id} scene={scene} index={index} ride={ride} progress={p} />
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
          <motion.span className="ascent-floor" aria-hidden="true">{floorText}</motion.span>
        </motion.div>
      </div>
    </section>
  );
}
