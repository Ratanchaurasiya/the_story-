import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from '../brand/brand-logo';
import Signature from '../brand/signature';
import { PROJECT_INFO } from '../../data/artefino.data';
import { normalizePath } from '../../config/routes.config';
import { useModalBehavior } from '../../hooks/use-modal-behavior';
import { assetUrl } from '../../utils/asset-url';
import { scrollToTarget } from '../../utils/smooth-scroll';

const PRIMARY = [
  { name: 'Home', to: '/', image: 'stories/elevation-dusk.webp' },
  { name: 'The project', to: '/project-overview', image: 'stories/elevation-day.webp' },
  { name: 'Interior spaces', to: '/sample-house', image: 'stories/living-pooja.webp' },
  { name: 'Floor plans', to: '/floor-plans', image: 'stories/kitchen-living.webp' },
  { name: 'Amenities', to: '/amenities', image: 'stories/foyer-lobby.webp' },
  { name: 'Location', to: '/location', image: 'stories/balcony-view.webp' },
];

const SECONDARY = [
  { name: 'About us', to: '/about' },
  { name: 'Highlights', to: '/highlights' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'Films', to: '/videos' },
  { name: 'Contact', to: '/contact' },
];

/**
 * Three-part header: menu, wordmark, private visit. It takes the tone of whatever section is
 * behind it (`theme-ink`, or `data-tone="ink"` for photographs), leaves on the way down and returns on the way up.
 */
export default function Navbar() {
  const pathname = usePathname() || '/';
  const currentPath = normalizePath(pathname);
  const [open, setOpen] = useState(false);
  const [ink, setInk] = useState(currentPath === '/');
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [preview, setPreview] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const menuRef = useRef(null);

  const [lastPath, setLastPath] = useState(currentPath);
  if (lastPath !== currentPath) {
    setLastPath(currentPath);
    setLeaving(open);
    setOpen(false);
    setHidden(false);
  }

  const close = useCallback(() => setOpen(false), []);
  const show = () => {
    setLeaving(false);
    setOpen(true);
  };
  // A link to another page keeps the menu up until the page curtain has covered the screen
  const follow = (to) => () => {
    if (to === currentPath) close();
  };
  useModalBehavior(open, close, { containerRef: menuRef });

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    const read = () => {
      raf = 0;
      const y = window.scrollY;
      const over = [...document.querySelectorAll('main [data-tone="ink"], main .theme-ink, footer')].some((el) => {
        const box = el.getBoundingClientRect();
        return box.top <= 36 && box.bottom > 36 && box.width > window.innerWidth * 0.95;
      });
      setInk(over);
      setAtTop(y < 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    // Page changes swap the sections underneath, so re-read when the main content is replaced
    const observer = new MutationObserver(onScroll);
    const main = document.getElementById('main-content');
    if (main) observer.observe(main, { childList: true });
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goHome = () => {
    if (currentPath === '/') scrollToTarget(0);
  };

  return (
    <>
      <header
        className={`site-header ${ink ? 'theme-ink' : ''} ${atTop ? '' : 'is-solid'} ${hidden && !open ? 'is-hidden' : ''}`}
      >
        <button type="button" className="site-header-link" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
          <span className="site-burger" aria-hidden="true" />
          Menu
        </button>
        <Link href="/" onClick={goHome} aria-label="The Stories home" className="site-header-mark">
          <BrandLogo decorative className="h-[18px] min-[375px]:h-[21px] sm:h-[28px] md:h-[30px] w-auto" />
        </Link>
        <Link href="/book-site-visit" className="site-header-link site-header-cta">
          <span className="hidden sm:inline">Private visit</span>
          <span className="sm:hidden">Visit</span>
        </Link>
      </header>

      <div
        ref={menuRef}
        className={`site-menu theme-ink ${open ? 'is-open' : ''} ${leaving ? 'is-leaving' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        data-lenis-prevent
      >
        <div className="site-menu-bar">
          <button type="button" className="site-header-link" onClick={close} data-autofocus>
            <span className="site-burger is-open" aria-hidden="true" />
            Close
          </button>
          <BrandLogo decorative className="h-[26px] sm:h-[30px] w-auto" />
          <Link href="/book-site-visit" className="site-header-link site-header-cta" onClick={follow('/book-site-visit')}>
            <span className="hidden sm:inline">Private visit</span>
            <span className="sm:hidden">Visit</span>
          </Link>
        </div>

        <div className="site-menu-body">
          <nav aria-label="Main">
            <ul className="site-menu-primary">
              {PRIMARY.map((item, index) => (
                <li key={item.to} style={{ '--i': index }}>
                  <Link
                    href={item.to}
                    aria-current={currentPath === item.to ? 'page' : undefined}
                    onClick={follow(item.to)}
                    onPointerEnter={() => setPreview(index)}
                    onFocus={() => setPreview(index)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-menu-side">
            <div className="site-menu-preview" aria-hidden="true">
              {open &&
                PRIMARY.map((item, index) => (
                  <img key={item.to} src={assetUrl(`/images/${item.image}`)} alt="" className={index === preview ? 'is-active' : ''} />
                ))}
            </div>
            <ul className="site-menu-secondary">
              {SECONDARY.map((item) => (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    aria-current={currentPath === item.to ? 'page' : undefined}
                    onClick={follow(item.to)}
                    className="link-draw"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-menu-foot">
          <a href={PROJECT_INFO.contact.phoneHref} className="link-draw">{PROJECT_INFO.contact.phoneDisplay}</a>
          <a href={PROJECT_INFO.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link-draw">WhatsApp</a>
          <Signature className="site-menu-signature" />
        </div>
      </div>
    </>
  );
}
