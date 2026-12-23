import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { assetUrl } from '../../utils/asset-url';

const LINES = [
  { figure: '165', text: 'homes in nine towers' },
  { figure: '2', text: 'homes to a floor' },
  { figure: '3', text: 'parking places for each home' },
];

function Figure({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const [armed, setArmed] = useState(false);

  // Digits show their real value until the page is interactive, then wait to roll into view
  useEffect(() => {
    const box = ref.current?.getBoundingClientRect();
    if (box && box.top > window.innerHeight) setArmed(true);
  }, []);

  return (
    <span ref={ref} className="scale-figure">
      <span className="sr-only">{value}</span>
      {[...value].map((digit, index) => (
        <span key={index} className="scale-digit" aria-hidden="true">
          <span
            style={{
              transform: `translateY(${armed && !inView ? 0 : -(Number(digit) + 10) * 5}%)`,
              transitionDelay: `${index * 90}ms`,
            }}
          >
            {Array.from({ length: 20 }, (_, n) => (
              <span key={n}>{n % 10}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Three facts that set the scale of the place, then the towers opening out to the full width. */
export default function ScaleStatement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'start 5%'] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(${(1 - v) * 14}% ${(1 - v) * 24}% ${(1 - v) * 14}% ${(1 - v) * 24}%)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);

  return (
    <section className="scale">
      <h2 className="sr-only">Artefino in numbers</h2>
      <ul className="shell scale-lines">
        {LINES.map((line) => (
          <li key={line.figure}>
            <Figure value={line.figure} />
            <span className="scale-text">{line.text}</span>
          </li>
        ))}
      </ul>
      <div ref={ref} className="scale-image" data-tone="ink">
        <motion.div style={{ clipPath }}>
          <motion.img
            src={assetUrl('/images/home/elevation-day.webp')}
            alt="Artefino in daylight, seen from Artefino Road"
            width="1724"
            height="859"
            loading="lazy"
            decoding="async"
            style={{ scale }}
          />
        </motion.div>
      </div>
    </section>
  );
}
