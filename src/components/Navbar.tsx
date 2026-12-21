import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE } from '../data/siteData';
import { ApertureIcon } from './Icons';
import { Button } from './Button';

const NAV_ITEMS = [
  { label: 'Events', to: '/portfolio' },
  { label: 'Journal', to: '/blog' },
  { label: 'About', to: '/about' },
];

interface NavbarProps {
  ready?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ ready = true }) => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }

    const onScroll = () => {
      const hero = document.getElementById('hero');
      const threshold = hero ? hero.offsetHeight * 0.65 : 500;
      setScrolledPastHero(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const useDark = scrolledPastHero || menuOpen;
  const textColor = useDark ? '#000000' : '#ffffff';
  const mutedColor = useDark ? 'rgba(0, 0, 0, 0.56)' : 'rgba(255, 255, 255, 0.64)';

  return (
    <>
      <motion.header
        className={`ap-nav-wrapper ${useDark ? 'is-dark' : 'is-light'}`}
        initial={{ opacity: 0, y: -16 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ap-progressive-blur" aria-hidden="true" />
        <nav className="ap-nav" style={{ color: textColor }}>
          <Link to="/" className="ap-nav-brand">
            <ApertureIcon size={22} color={textColor} />
            <div className="ap-nav-brand-text">
              <span className="ap-nav-brand-name">{SITE.photographerName}</span>
              <span className="ap-nav-brand-role" style={{ color: mutedColor }}>
                {SITE.role}
              </span>
            </div>
          </Link>

          <div className="ap-nav-right">
            <div className="ap-nav-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`ap-nav-link ${pathname.startsWith(item.to) ? 'is-active' : ''}`}
                  style={{
                    color: pathname.startsWith(item.to) ? textColor : mutedColor,
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="ap-nav-cta-desktop">
              <Button to="/contact" variant={useDark ? 'dark' : 'light'}>
                Contact
              </Button>
            </div>

            <button
              type="button"
              className={`ap-hamburger ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="ap-mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ap-mobile-menu-links">
              <Link to="/" className="ap-mobile-menu-link">
                Home
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link key={item.to} to={item.to} className="ap-mobile-menu-link">
                  {item.label}
                </Link>
              ))}
              <Link to="/contact" className="ap-mobile-menu-link">
                Contact
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p className="type-body-sm" style={{ color: 'rgba(0,0,0,0.48)' }}>
                {SITE.responseTime}
              </p>
              <Button to="/contact" variant="dark" style={{ width: '100%' }}>
                Let&apos;s set the stage
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
