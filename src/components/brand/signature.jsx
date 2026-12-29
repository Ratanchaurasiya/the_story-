import React from 'react';

/** Brochure cover signature: "It's all about STORY · कहानी · વાર્તા". */
export default function Signature({ className = '', write = false, delay = 0 }) {
  return (
    <span
      className={`inline-block tracking-[0.14em] text-xs uppercase font-medium ${write ? 'signature-wipe signature-written' : ''} ${className}`}
      style={write ? { '--signature-delay': `${delay}s` } : undefined}
    >
      It’s all about STORY · कहानी · વાર્તા
    </span>
  );
}
