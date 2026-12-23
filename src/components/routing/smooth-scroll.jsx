import { useEffect } from 'react';
import { cancelFrame, frame } from 'framer-motion';
import Lenis from 'lenis';
import { setLenis } from '../../utils/smooth-scroll';

/**
 * One Lenis instance for the whole site, ticked by Framer Motion so scroll and scroll-linked
 * motion always share a frame. Touch keeps native scrolling and reduced motion is respected.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.09, stopInertiaOnNavigate: true });
    const tick = ({ timestamp }) => lenis.raf(timestamp);
    setLenis(lenis);
    frame.update(tick, true);

    return () => {
      cancelFrame(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
