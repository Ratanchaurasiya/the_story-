let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

const easeInOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Scrolls to a Y position or element through Lenis when it is running, natively otherwise. */
export function scrollToTarget(target, { immediate = false, duration = 1.4 } = {}) {
  if (typeof window === 'undefined') return;
  if (instance) {
    instance.scrollTo(target, { immediate, force: true, duration, easing: easeInOut });
    return;
  }
  const behavior = immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target?.scrollIntoView({ behavior, block: 'start' });
}
