import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTarget } from '../../utils/smooth-scroll';

/**
 * Scrolls to a #hash target on first load and on same-page hash links.
 * Page changes are reset by the router, behind the curtain, once the old page has left.
 */
export default function ScrollToTop() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) scrollToTarget(el);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return null;
}
