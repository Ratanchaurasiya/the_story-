import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BrushStroke from '../brand/brush-stroke';

const WORDS =
  'This development stands as a signature of highest standards. Designed for those who recognise that the finest things in life don’t just happen; they are authored.'.split(' ');

function Word({ children, index, progress }) {
  const start = 0.08 + (index / WORDS.length) * 0.62;
  const opacity = useTransform(progress, [start, start + 0.1], [0.16, 1]);
  return (
    <motion.span className="ink-word" style={{ opacity }}>
      {children}{' '}
    </motion.span>
  );
}

/** The brochure's own promise, inked in as you read while the three-bar motif reveals itself. */
export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 85%'] });
  const stem = useTransform(scrollYProgress, [0.05, 0.8], [0, 1]);

  return (
    <section ref={ref} className="manifesto shell">
      <blockquote className="manifesto-text">
        {WORDS.map((word, index) => (
          <Word key={`${word}-${index}`} index={index} progress={scrollYProgress}>
            {word}
          </Word>
        ))}
      </blockquote>
      <BrushStroke stem={stem} className="manifesto-brush" />
    </section>
  );
}
