import React from 'react';
import { motion } from 'framer-motion';

/** Quiet entrance for a section: one short rise as it comes into view. */
export default function ScrollReveal({ children, className = '', delay = 0, duration = 0.9, yOffset = 28, once = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.04 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
