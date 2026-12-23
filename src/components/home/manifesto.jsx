import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BrushStroke from '../brand/brush-stroke';

const WORDS =
  'We won’t hand you the keys to your home, but rather a paintbrush to sketch the story called life.'.split(' ');

function Word({ children, index, progress }) {
  const start = 0.08 + (index / WORDS.length) * 0.62;
  const opacity = useTransform(progress, [start, start + 0.1], [0.16, 1]);
  return (
    <motion.span className="ink-word" style={{ opacity }}>
      {children}{' '}
    </motion.span>
  );
}

/** The brochure's own promise, inked in as you read while the brand stroke paints itself. */
export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 85%'] });
  const stem = useTransform(scrollYProgress, [0.05, 0.8], [0, 1]);
  const dot = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

  return (
    <section ref={ref} className="manifesto shell">
      <blockquote className="manifesto-text">
        {WORDS.map((word, index) => (
          <Word key={`${word}-${index}`} index={index} progress={scrollYProgress}>
            {word}
          </Word>
        ))}
      </blockquote>
      <BrushStroke stem={stem} dot={dot} className="manifesto-brush" />
    </section>
  );
}
