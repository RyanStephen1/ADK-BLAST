import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Leave in-page anchors (e.g. /privacy-policy#privacy-3) where the browser put them.
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
