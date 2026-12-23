import React from 'react';
import { BRUSH_DOT, BRUSH_STEM } from './brush-stroke';

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3.1,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const LETTERS = [
  <path key="a" {...STROKE} d="M6.3 15.5H16.5c4 0 6.2 2.6 6.2 7V42H11.5c-4.2 0-7-2.8-7-6.8s2.8-6.8 7-6.8H22.7" />,
  <path key="r" {...STROKE} d="M33.5 42V15.5M33.5 25c0-6 3.2-9.5 8.4-9.5h3.1" />,
  <path key="t" {...STROKE} d="M58.5 9.7V35.5c0 4 2.4 6.5 6.5 6.5h3.6M53.6 16H67.6" />,
  <React.Fragment key="e">
    <path {...STROKE} d="M94.8 42H86.5c-5.8 0-9.7-4-9.7-10.4V25.8c0-6.2 4-10.3 9.7-10.3s9.2 4 9.2 9.6v3.8H77" />
    <path {...STROKE} strokeWidth={1.8} d="M96.5 11c1.1.9 1.6 2.4 1.3 4.2" />
  </React.Fragment>,
  <path key="f" {...STROKE} d="M110 42V16c0-7 3.4-11 9.4-11M106.2 16h13.6" />,
  <path key="n" {...STROKE} d="M153.5 42V15.5h11.6c5 0 6.8 3.2 6.8 8.3V42" />,
  <rect key="o" {...STROKE} x="180.7" y="15.4" width="19.8" height="26.8" rx="9.2" />,
];

/**
 * The Artefino wordmark, redrawn from the brochure. Letters take the surrounding text colour;
 * the brush-stroke "i" is always vermilion. `animate` plays the opening once: letters rise, then
 * the brush lands.
 */
export default function BrandLogo({ className = 'h-8', animate = false, decorative = false }) {
  return (
    <svg
      viewBox="0 0 205 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 overflow-visible ${animate ? 'brush-painted' : ''} ${className}`}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'Artefino' })}
    >
      {LETTERS.map((letter, index) => (
        <g key={letter.key} className={animate ? 'mark-letter' : undefined} style={animate ? { '--i': index } : undefined}>
          {letter}
        </g>
      ))}
      <g transform="translate(124.6 2.3) scale(.223)" className="text-vermilion" style={{ '--brush-delay': '0.75s' }}>
        {animate && (
          <mask id="brush-opening" className="brush-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="245">
            <path d={BRUSH_STEM} pathLength="1" fill="none" stroke="#fff" strokeWidth="58" />
            <path d={BRUSH_DOT} pathLength="1" fill="none" stroke="#fff" strokeWidth="42" />
          </mask>
        )}
        <g mask={animate ? 'url(#brush-opening)' : undefined}>
          <use href="#af-brush" width="113.2" height="200" />
        </g>
      </g>
    </svg>
  );
}
