import React from 'react';
import { BRUSH_PATH, BRUSH_VIEWBOX, SIGNATURE_PATH, SIGNATURE_VIEWBOX } from './brand-paths';

/**
 * Brand artwork defined once per page and referenced with <use>, so the detailed brush and
 * signature outlines are not repeated in the markup every time the mark appears.
 */
export default function BrandSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <symbol id="af-brush" viewBox={`0 0 ${BRUSH_VIEWBOX.join(' ')}`} overflow="visible">
        <path d={BRUSH_PATH} fill="currentColor" />
      </symbol>
      <symbol id="af-signature" viewBox={`0 0 ${SIGNATURE_VIEWBOX.join(' ')}`} overflow="visible">
        <path d={SIGNATURE_PATH} fill="currentColor" />
      </symbol>
    </svg>
  );
}
