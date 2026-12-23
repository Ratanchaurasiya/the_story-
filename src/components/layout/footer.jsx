import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../brand/brand-logo';
import Signature from '../brand/signature';
import { PROJECT_INFO } from '../../data/artefino.data';
import { scrollToTarget } from '../../utils/smooth-scroll';

const COPYRIGHT_YEAR = new Date().getFullYear();

const COLUMNS = [
  [
    ['Home', '/'],
    ['The project', '/project-overview'],
    ['Highlights', '/highlights'],
    ['Amenities', '/amenities'],
    ['Location', '/location'],
    ['About us', '/about'],
  ],
  [
    ['Sample homes', '/sample-house'],
    ['Floor plans', '/floor-plans'],
    ['Gallery', '/gallery'],
    ['Films', '/videos'],
    ['Contact', '/contact'],
    ['Private visit', '/book-site-visit'],
  ],
];

export default function Footer({ onOpenBrochure }) {
  const { contact, media } = PROJECT_INFO;

  return (
    <footer className="site-footer theme-ink" data-tone="ink">
      <div className="shell site-footer-top">
        <div className="site-footer-contact">
          <Signature className="site-footer-signature" />
          <a href={contact.phoneHref} className="link-draw type-title">{contact.phoneDisplay}</a>
          <p>
            <a href={contact.emailHref} className="link-draw">{contact.email}</a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link-draw">WhatsApp</a>
          </p>
          <address>{PROJECT_INFO.address}</address>
        </div>

        <nav aria-label="Footer" className="site-footer-nav">
          {COLUMNS.map((links) => (
            <ul key={links[0][0]}>
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="link-draw">{label}</Link>
                </li>
              ))}
            </ul>
          ))}
          <ul>
            <li>
              <a href={media.brochurePdfUrl} download={media.brochureFileName} className="link-draw">Download brochure</a>
            </li>
            <li>
              <button type="button" onClick={() => onOpenBrochure?.()} className="link-draw">Request floor plans</button>
            </li>
            <li>
              <button type="button" onClick={() => scrollToTarget(0, { duration: 2 })} className="link-draw">Back to top</button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="shell site-footer-mark">
        <BrandLogo decorative className="w-full h-auto" />
      </div>

      <div className="shell site-footer-legal">
        <p>Gujarat RERA: {PROJECT_INFO.reraNumber}</p>
        <div>
          <span>© {COPYRIGHT_YEAR} Sheladia Pushp Realty. {PROJECT_INFO.jurisdiction}.</span>
          <span className="site-footer-policies">
            <Link to="/privacy-policy" className="link-draw">Privacy</Link>
            <Link to="/terms-and-conditions" className="link-draw">Terms</Link>
            <Link to="/logs" className="link-draw">Enquiry logs</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
