import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { PROJECT_INFO } from '../../data/artefino.data';
import { assetUrl } from '../../utils/asset-url';

const CREDITS = [
  {
    num: '01',
    role: 'PROJECT BY',
    name: 'Urban Edge Buildcon',
    detail: 'Primary developer of THE STORIES | NARANPURA — 26 exclusive residences along 12.0 Mt. wide T.R.P Road.',
    meta: 'Lead Developer · Naranpura',
    to: '/about',
    actionLabel: 'Explore developer profile',
  },
  {
    num: '02',
    role: 'ENDORSED BY',
    name: 'Urvashi Rautela',
    detail: '“I’ve Heard Many Stories But The One Behind This Is Most Incredible I Came Across.”',
    meta: 'Official Endorsement',
    to: '/about',
    actionLabel: 'Read endorsement',
  },
  {
    num: '03',
    role: 'DEVELOPMENT PARTNER',
    name: 'Nirvanaa Corp · Monarch · Advaitya Group',
    partners: ['Nirvanaa Corp', 'Monarch · Creating Aspirations', 'Advaitya Group'],
    detail: 'Co-authoring 3 BHK Palatial Living & 4 BHK Duplex Penthouses with only 2 units each floor, personal lift foyers, and lifetime free electricity.',
    meta: 'Development Partners',
    to: '/project-overview',
    actionLabel: 'See project overview',
  },
  {
    num: '04',
    role: 'GUJARAT RERA',
    name: 'RAA17503',
    detail: 'Registered under Gujarat RERA (WWW.GUJRERA.GUJARAT.GOV.IN) · Ahmedabad Jurisdiction.',
    meta: 'Verified Registration',
    to: null,
    actionLabel: null,
  },
];

const NEARBY = [
  ['Shree Natvar Pushti Sadan Haveli', 'Next door'],
  ['Veer Savarkar Sports Complex', '1 min'],
  ['5 Temples & Jain Derasars', 'Close vicinity'],
  ['132 Feet Ring Rd. & S.G. Highway', '2 – 8 min'],
];

/** Where it stands in Naranpura and split sticky editorial dossier for project credits. */
export default function Makers() {
  const ref = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  const current = CREDITS[activeIndex];

  return (
    <>
      <section className="place shell chapter">
        <div ref={ref} className="place-photo">
          <motion.img
            src={assetUrl('/images/stories/foyer-lobby.webp')}
            alt="THE STORIES entrance foyer in Naranpura, Ahmedabad"
            width="1920"
            height="1129"
            loading="lazy"
            decoding="async"
            style={{ y, scale: 1.08, objectPosition: '82% 50%' }}
          />
        </div>
        <div className="place-copy">
          <h2 className="type-title">In the heart of Naranpura.</h2>
          <p className="type-lead">Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar Sports Complex, Ahmedabad 380063.</p>
          <dl className="place-list">
            {NEARBY.map(([name, distance]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{distance}</dd>
              </div>
            ))}
          </dl>
          <div className="place-links">
            <Link href="/location" className="btn btn-line">Explore the area</Link>
            <a href={PROJECT_INFO.media.googleMapsShortUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="credits shell" aria-label="Project credits and RERA registration">
        <motion.header
          className="credits-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="credits-eyebrow">Authored Collaboration · Naranpura</span>
          <h2 className="type-title">The hands behind THE STORIES.</h2>
        </motion.header>

        <div className="credits-split">
          {/* Left Sticky Editorial Stage */}
          <div className="credits-stage-wrap">
            <div className={`credits-stage ${current.to ? '' : 'is-credential'}`}>
              <span className="credits-stage-glow" aria-hidden="true" />
              <span className="credits-stage-texture" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="credits-stage-inner"
                >
                  <div className="credits-stage-top">
                    <div className="credits-stage-num-group">
                      <span className="credits-stage-num">{current.num}</span>
                      <span className="credits-stage-total">/ {String(CREDITS.length).padStart(2, '0')}</span>
                    </div>
                    <span className="credits-stage-role">{current.role}</span>
                  </div>

                  <div className="credits-stage-body">
                    {current.partners ? (
                      <ul className="credits-stage-partners">
                        {current.partners.map((partner) => (
                          <li key={partner}>{partner}</li>
                        ))}
                      </ul>
                    ) : (
                      <h3 className="credits-stage-name">{current.name}</h3>
                    )}
                    <p className="credits-stage-detail">{current.detail}</p>
                  </div>

                  <div className="credits-stage-foot">
                    <span className="credits-stage-meta">{current.meta}</span>
                    {current.to && (
                      <Link href={current.to} className="credits-stage-cta">
                        <span>{current.actionLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive Ledger */}
          <div className="credits-ledger" role="list">
            {CREDITS.map((item, index) => {
              const isActive = activeIndex === index;
              const isClickable = Boolean(item.to);

              return (
                <motion.div
                  key={`${item.num}-${item.name}`}
                  role="listitem"
                  className={`ledger-row ${isActive ? 'is-active' : ''} ${isClickable ? 'is-clickable' : 'is-credential'}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="ledger-num">{item.num}</span>
                  <div className="ledger-text">
                    <span className="ledger-role">{item.role}</span>
                    {item.partners ? (
                      <div className="ledger-partners">
                        {item.partners.map((partner) => (
                          <span key={partner} className="ledger-name">{partner}</span>
                        ))}
                      </div>
                    ) : (
                      <span className="ledger-name">{item.name}</span>
                    )}
                  </div>
                  <span className="ledger-indicator" aria-hidden="true">
                    {isClickable ? <ArrowUpRight className="w-4 h-4" /> : 'RERA'}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
