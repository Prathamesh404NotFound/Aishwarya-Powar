import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* Handles hash scrolling; normal route top-reset is handled by AnimatePresence onExitComplete */
export const ScrollToTop = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return null;
};
