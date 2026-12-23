import React from 'react';

/** "live artfully" in the brochure's handwriting. `write` plays it once, left to right. */
export default function Signature({ className = '', write = false, delay = 0 }) {
  return (
    <svg
      viewBox="0 0 207.3 44.9"
      role="img"
      aria-label="live artfully"
      className={`${write ? 'signature-wipe signature-written' : ''} ${className}`}
      style={write ? { '--signature-delay': `${delay}s` } : undefined}
    >
      <use href="#af-signature" width="207.3" height="44.9" />
    </svg>
  );
}
