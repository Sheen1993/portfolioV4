import { useEffect } from 'react';

/**
 * Fades sections in as they scroll into view (transform + opacity only).
 * Anything already on screen is marked revealed BEFORE hiding is enabled,
 * so there's no flash and no layout shift. Without JS, nothing is hidden.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) return;

    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-revealed');
    }
    document.documentElement.classList.add('reveal-ready');

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    els.filter((el) => !el.classList.contains('is-revealed')).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
