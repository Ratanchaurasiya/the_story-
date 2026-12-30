'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { scrollToTarget } from '../../utils/smooth-scroll';

/**
 * Scrolls to a #hash target on load/navigation, or resets scroll to top on route change.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) scrollToTarget(el);
      }, 80);
      return () => window.clearTimeout(timer);
    }
    scrollToTarget(0, { immediate: true });
    return undefined;
  }, [pathname]);

  return null;
}
