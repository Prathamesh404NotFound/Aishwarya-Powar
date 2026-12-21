import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ApertureIcon } from './Icons';

const BOTTOM_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/portfolio' },
  { label: 'Journal', to: '/blog' },
  { label: 'About Me', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [visible, setVisible] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setVisible(true);
      return;
    }

    const onScroll = () => {
      const hero = document.getElementById('hero');
      const threshold = hero ? hero.offsetHeight * 0.6 : 420;
      setVisible(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="ap-bottom-nav"
          aria-label="Primary dock navigation"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/" className="ap-bottom-nav-logo" aria-label="Home">
            <ApertureIcon size={22} color="#ffffff" />
          </Link>

          <div className="ap-bottom-nav-links">
            {BOTTOM_LINKS.map((item) => {
              const active =
                item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`ap-bottom-nav-link ${active ? 'is-active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="bottom-nav-morph-pill"
                      className="ap-bottom-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
