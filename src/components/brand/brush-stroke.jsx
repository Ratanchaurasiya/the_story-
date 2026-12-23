import React, { useId } from 'react';
import { motion } from 'framer-motion';

// Centre lines of the stem and the dot, in the brush artwork's own coordinates
export const BRUSH_STEM = 'M73 30C58 66 24 106 18 148C15 172 26 188 50 200';
export const BRUSH_DOT = 'M116 2C100 0 86 12 98 36';

/**
 * The Artefino brush stroke. Pass `progress` (a 0-1 MotionValue) to paint it with scroll;
 * without it the stroke is simply there.
 */
export default function BrushStroke({ className = '', stem, dot, style }) {
  const maskId = `brush-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const painted = Boolean(stem);

  return (
    <svg
      viewBox="0 0 113.2 200"
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible text-vermilion ${className}`}
      style={style}
    >
      {painted && (
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="245">
          <motion.path d={BRUSH_STEM} fill="none" stroke="#fff" strokeWidth="58" style={{ pathLength: stem }} />
          <motion.path d={BRUSH_DOT} fill="none" stroke="#fff" strokeWidth="42" style={{ pathLength: dot ?? stem }} />
        </mask>
      )}
      <g mask={painted ? `url(#${maskId})` : undefined}>
        <use href="#af-brush" width="113.2" height="200" />
      </g>
    </svg>
  );
}
