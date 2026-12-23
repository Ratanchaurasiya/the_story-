import { useEffect, useState } from 'react';

/** True once the visitor has scrolled past the first screen, or past the whole home opening. */
export function usePastOpening() {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const opening = document.querySelector('.ascent-track');
      const limit = opening ? opening.offsetHeight - window.innerHeight * 0.5 : 120;
      setPast(window.scrollY > limit);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return past;
}
