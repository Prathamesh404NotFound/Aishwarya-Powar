import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { ApertureIcon } from './Icons';

interface PageTransitionProps {
  children: React.ReactNode;
}

const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/portfolio': 'Events',
  '/blog': 'Journal',
  '/about': 'About',
  '/contact': 'Contact',
  '/privacy-policy': 'Privacy',
  '/terms-and-conditions': 'Terms',
  '/404': '404',
};

function getRouteLabel(pathname: string): string {
  if (ROUTE_LABELS[pathname]) return ROUTE_LABELS[pathname];
  if (pathname.startsWith('/portfolio/')) return 'Event Detail';
  if (pathname.startsWith('/blog/')) return 'Article';
  return 'Aishwarya Powar';
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <motion.div
      className="ap-page-stage"
      initial={{ opacity: 0, y: 64, scale: 0.98 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.65,
          delay: 0.12,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      exit={{
        opacity: 0.25,
        y: -52,
        scale: 0.96,
        transition: {
          duration: 0.42,
          ease: [0.64, 0, 0.78, 0],
        },
      }}
    >
      {children}
    </motion.div>
  );
};

/* Morphing curved curtain overlay that sweeps on every route change after initial mount */
export const MorphRouteCurtain: React.FC = () => {
  const { pathname } = useLocation();
  const isFirst = useRef(true);
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle');
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    setLabel(getRouteLabel(pathname));
    setPhase('in');

    const toOut = window.setTimeout(() => {
      setPhase('out');
    }, 360);

    const toIdle = window.setTimeout(() => {
      setPhase('idle');
    }, 880);

    return () => {
      window.clearTimeout(toOut);
      window.clearTimeout(toIdle);
    };
  }, [pathname]);

  if (phase === 'idle') return null;

  return (
    <motion.div
      className="ap-morph-curtain"
      aria-hidden="true"
      initial={{
        y: '100%',
        borderTopLeftRadius: '48% 18%',
        borderTopRightRadius: '48% 18%',
        borderBottomLeftRadius: '0%',
        borderBottomRightRadius: '0%',
      }}
      animate={
        phase === 'in'
          ? {
              y: '0%',
              borderTopLeftRadius: '0% 0%',
              borderTopRightRadius: '0% 0%',
              borderBottomLeftRadius: '0% 0%',
              borderBottomRightRadius: '0% 0%',
            }
          : {
              y: '-105%',
              borderTopLeftRadius: '0% 0%',
              borderTopRightRadius: '0% 0%',
              borderBottomLeftRadius: '48% 18%',
              borderBottomRightRadius: '48% 18%',
            }
      }
      transition={{
        duration: phase === 'in' ? 0.36 : 0.5,
        ease: phase === 'in' ? [0.76, 0, 0.24, 1] : [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="ap-morph-curtain-inner"
        initial={{ opacity: 0, y: 18, scale: 0.9 }}
        animate={
          phase === 'in'
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: -24, scale: 0.94 }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          animate={{ rotate: 180 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-flex' }}
        >
          <ApertureIcon size={28} color="#ffffff" />
        </motion.span>
        <span className="ap-morph-curtain-label">{label}</span>
      </motion.div>
    </motion.div>
  );
};
