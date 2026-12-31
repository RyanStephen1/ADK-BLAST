import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const isFreshVisit = () =>
  (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'navigate';

/**
 * Scrolls to the top, or to the #anchor, when a link is followed. Back, forward and reload are left to the
 * browser. A first visit to an #anchor is handled here because the browser can skip its own jump when the
 * router starts up mid-load. Keep `scroll-behavior: smooth` out of the CSS: it animates that browser jump,
 * and the two scrolls then add up to the wrong position.
 */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);
  const initialKey = useRef(key);

  useEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;
    const arrivedAtAnchor = key === initialKey.current && Boolean(hash) && isFreshVisit();
    if (navigationType === 'POP' && !arrivedAtAnchor) return;

    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = samePage && !arrivedAtAnchor && !reduceMotion ? 'smooth' : 'auto';

    // The target page is lazy-loaded, so its anchor may not exist, or may still be hidden by Suspense.
    const deadline = performance.now() + 3000;
    let frame = 0;
    const seek = () => {
      const target = document.getElementById(hash.slice(1));
      if (target?.getClientRects().length) target.scrollIntoView({ behavior });
      else if (performance.now() < deadline) frame = requestAnimationFrame(seek);
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollToTop;
