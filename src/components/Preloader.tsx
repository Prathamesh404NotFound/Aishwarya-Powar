import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ApertureIcon } from './Icons';

interface PreloaderProps {
  onComplete: () => void;
}

interface PolaroidItem {
  src: string;
  alt: string;
  className: string;
  rotate: number;
  offsetX: number;
  offsetY: number;
  delay: number;
}

const POLAROIDS: PolaroidItem[] = [
  {
    src: '/images/event-weddings.jpg',
    alt: 'Wedding stage spotlight',
    className: 'ap-polaroid--tc',
    rotate: 0,
    offsetX: 0,
    offsetY: 28,
    delay: 0.08,
  },
  {
    src: '/images/event-engagements.jpg',
    alt: 'Engagement celebration venue',
    className: 'ap-polaroid--tl',
    rotate: -16,
    offsetX: 40,
    offsetY: 24,
    delay: 0.2,
  },
  {
    src: '/images/event-cultural.jpg',
    alt: 'Cultural festival stage',
    className: 'ap-polaroid--tr',
    rotate: 11,
    offsetX: -40,
    offsetY: 24,
    delay: 0.32,
  },
  {
    src: '/images/journal-backstage.jpg',
    alt: 'Backstage preparation table',
    className: 'ap-polaroid--bl',
    rotate: 9,
    offsetX: 32,
    offsetY: -24,
    delay: 0.44,
  },
  {
    src: '/images/event-special.jpg',
    alt: 'Live auditorium event stage',
    className: 'ap-polaroid--br',
    rotate: -10,
    offsetX: -32,
    offsetY: -24,
    delay: 0.56,
  },
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startExit = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1850);

    return () => {
      window.clearTimeout(startExit);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ap-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ap-preloader-stage">
            {POLAROIDS.map((item) => (
              <motion.div
                key={item.src}
                className={`ap-polaroid ${item.className}`}
                initial={{
                  opacity: 0,
                  scale: 0.72,
                  x: item.offsetX,
                  y: item.offsetY,
                  rotate: item.rotate * 1.4,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotate: item.rotate,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.86,
                  y: -18,
                  transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
                }}
                transition={{
                  duration: 0.65,
                  delay: item.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img src={item.src} alt={item.alt} />
              </motion.div>
            ))}

            <motion.div
              className="ap-preloader-aperture"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75, transition: { duration: 0.3 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'flex' }}
              >
                <ApertureIcon size={46} color="#000000" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
