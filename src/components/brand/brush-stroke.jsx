import React from 'react';
import { motion } from 'framer-motion';

/**
 * THE STORIES three-bar architectural motif from the brochure margin.
 */
export default function BrushStroke({ className = '', stem, style }) {
  const scale = stem ?? 1;

  return (
    <svg
      viewBox="0 0 48 64"
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible text-vermilion ${className}`}
      style={style}
    >
      <motion.rect x="6" y="16" width="36" height="3.2" rx="1.6" fill="currentColor" style={{ scaleX: scale, originX: 0 }} />
      <motion.rect x="6" y="30" width="28" height="3.2" rx="1.6" fill="currentColor" style={{ scaleX: scale, originX: 0 }} />
      <motion.rect x="6" y="44" width="36" height="3.2" rx="1.6" fill="currentColor" style={{ scaleX: scale, originX: 0 }} />
    </svg>
  );
}
