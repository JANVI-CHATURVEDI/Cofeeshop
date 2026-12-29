import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resets scroll position on route changes. Hash targets are retried for a
 * short window because lazily loaded pages mount late.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(id);
      if (target) {
        // Deep links should land on the section immediately. Smooth scrolling
        // from the top can be interrupted while lazy sections and images settle.
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      attempts += 1;
      // Lazy home sections can take a few seconds on a slow connection.
      if (attempts < 90) {
        timer = window.setTimeout(tryScroll, 60);
      }
    };

    // Wait one frame so a normal (non-transition) mount can paint first.
    const frame = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}
