import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_INFO } from '../../data/artefino.data';
import { usePastOpening } from '../../hooks/use-past-opening';

/** Phone actions within thumb reach, once the opening scene has had the screen to itself. */
export default function MobileBottomBar() {
  const shown = usePastOpening();
  return (
    <nav aria-label="Quick contact" className={`quick-bar theme-ink ${shown ? '' : 'is-away'}`}>
      <a href={PROJECT_INFO.contact.phoneHref}>Call</a>
      <a href={PROJECT_INFO.contact.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <Link to="/book-site-visit">Private visit</Link>
    </nav>
  );
}
