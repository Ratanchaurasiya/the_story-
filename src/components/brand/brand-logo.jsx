import React, { useId } from 'react';

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.6,
  strokeLinecap: 'butt',
  strokeLinejoin: 'miter',
};

/**
 * THE STORIES official wordmark — geometric sans with the signature detached-stem "R"
 * and metallic rose-gold three-bar "E".
 */
export default function BrandLogo({ className = 'h-8', animate = false, decorative = false }) {
  const gradId = `stories-copper-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <svg
      viewBox="0 0 324 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 overflow-visible ${animate ? 'brush-painted' : ''} ${className}`}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'THE STORIES' })}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9d6d52" />
          <stop offset="48%" stopColor="#e8c3ad" />
          <stop offset="100%" stopColor="#8b5b41" />
        </linearGradient>
      </defs>

      {/* T */}
      <path {...STROKE} d="M10 11.5H30M20 11.5V33" />
      {/* H */}
      <path {...STROKE} d="M43 10.5V33M61 10.5V33M43 22H61" />
      {/* E */}
      <path {...STROKE} d="M91 11.5H76V32.5H91M76 22H88.5" />

      {/* S */}
      <path
        {...STROKE}
        d="M132.5 14.5C132.5 12 129.6 10.8 126.2 10.8C122.4 10.8 120 12.6 120 15.2C120 18.2 123.3 19.6 126.8 20.8C130.6 22.1 133.5 23.6 133.5 27.1C133.5 30.6 130.4 33 126.2 33C122.2 33 119.3 31.1 118.8 28.4"
      />
      {/* T */}
      <path {...STROKE} d="M146.5 11.5H166.5M156.5 11.5V33" />
      {/* O */}
      <circle {...STROKE} cx="190" cy="22" r="11" />
      {/* R (signature detached lower stem) */}
      <path
        {...STROKE}
        d="M216 11.5H225C229.6 11.5 232.6 13.7 232.6 17.1C232.6 20.5 229.6 22.6 225 22.6H216M224.2 22.6L233.2 33M216 25.8V33"
      />
      {/* I */}
      <path {...STROKE} d="M248.5 10.5V33" />

      {/* E (metallic three-bar motif) */}
      <g fill={`url(#${gradId})`}>
        <rect x="263.5" y="10.2" width="18" height="2.8" />
        <rect x="263.5" y="20.6" width="18" height="2.8" />
        <rect x="263.5" y="31" width="18" height="2.8" />
      </g>

      {/* S */}
      <path
        {...STROKE}
        d="M312.5 14.5C312.5 12 309.6 10.8 306.2 10.8C302.4 10.8 300 12.6 300 15.2C300 18.2 303.3 19.6 306.8 20.8C310.6 22.1 313.5 23.6 313.5 27.1C313.5 30.6 310.4 33 306.2 33C302.2 33 299.3 31.1 298.8 28.4"
      />
    </svg>
  );
}
