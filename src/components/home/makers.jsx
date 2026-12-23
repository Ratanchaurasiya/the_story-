import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECT_INFO } from '../../data/artefino.data';
import { assetUrl } from '../../utils/asset-url';

const CREDITS = [
  ['Developed by', 'Sheladia Pushp Realty'],
  ['Architecture', 'The Diagram Architects'],
  ['Landscape', 'The Landscape Stories'],
  ['Lighting', 'Zion Dzine'],
  ['Structure', 'Umang Patel'],
  ['Services', 'Jhaveri & Associates'],
];

const NEARBY = [
  ['Palladium Mall', '1 km'],
  ['Zydus Cancer Hospital', 'Close by'],
  ['SG Highway and the metro', '1 to 10 min'],
  ['Udgam, Zebar, St. Kabir and DPS', '1 to 10 min'],
];

/** Where it stands and who made it: an address, then film-style credits. */
export default function Makers() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <>
      <section className="place shell chapter">
        <div ref={ref} className="place-photo">
          <motion.img
            src={assetUrl('/images/artefino-gate-dusk.webp')}
            alt="The Artefino gate at dusk, with the name lit above the drive"
            width="862"
            height="859"
            loading="lazy"
            decoding="async"
            style={{ y, scale: 1.16 }}
          />
        </div>
        <div className="place-copy">
          <h2 className="type-title">On a road that took our name.</h2>
          <p className="type-lead">Artefino Road, Thaltej. Beside Prime Street Bungalows.</p>
          <dl className="place-list">
            {NEARBY.map(([name, distance]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{distance}</dd>
              </div>
            ))}
          </dl>
          <div className="place-links">
            <Link to="/location" className="btn btn-line">Explore the area</Link>
            <a href={PROJECT_INFO.media.googleMapsShortUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="credits shell">
        <h2 className="sr-only">The people behind Artefino</h2>
        <dl>
          {CREDITS.map(([role, name], index) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <dt>{role}</dt>
              <dd>{name}</dd>
            </motion.div>
          ))}
        </dl>
      </section>
    </>
  );
}
