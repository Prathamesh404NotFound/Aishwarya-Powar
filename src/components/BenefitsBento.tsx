import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BENEFIT_CARDS } from '../data/siteData';
import { ClockClockwiseIcon, StarIcon } from './Icons';

/* ===== Animated Counter (0 -> target on scroll into view) ===== */
const AnimatedCounter: React.FC<{ target: number; duration?: number }> = ({
  target,
  duration = 1400,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return <span ref={ref}>{value}</span>;
};

/* ===== Draggable Before / After Comparison Slider ===== */
const BeforeAfterSlider: React.FC<{ before: string; after: string }> = ({ before, after }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);

  // Subtle idle sweep until the user interacts
  useEffect(() => {
    if (interacted) return;
    let raf = 0;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      setPos(50 + Math.sin(elapsed * 0.9) * 18);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [interacted]);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <div
      ref={containerRef}
      className="ap-ba-slider"
      onPointerDown={(e) => {
        setInteracted(true);
        setDragging(true);
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      role="slider"
      aria-label="Before and after comparison"
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        setInteracted(true);
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(8, p - 4));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(92, p + 4));
      }}
    >
      {/* After (right/full base) */}
      <img src={after} alt="Warm polished final look" className="ap-ba-img" draggable={false} />

      {/* Before (left clipped layer) */}
      <div
        className="ap-ba-before"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img src={before} alt="Raw ungraded frame" className="ap-ba-img" draggable={false} />
      </div>

      {/* Divider line & chevrons */}
      <div className="ap-ba-divider" style={{ left: `${pos}%` }}>
        <span className="ap-ba-arrows" aria-hidden="true">
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
            <path d="M7.5 2L2.5 7L7.5 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
            <path d="M2.5 2L7.5 7L2.5 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
};

/* ===== Minimalist Analog Clock (ticking red second hand) ===== */
const AnalogClock: React.FC = () => {
  const ticks = Array.from({ length: 12 });
  return (
    <div className="ap-clock-wrap" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="ap-clock-svg">
        <circle cx="100" cy="100" r="94" fill="#eceeef" stroke="rgba(0,0,0,0.06)" strokeWidth="2" />
        {ticks.map((_, i) => {
          const angle = i * 30;
          return (
            <line
              key={i}
              x1="100"
              y1="14"
              x2="100"
              y2={i % 3 === 0 ? '26' : '21'}
              stroke={i % 3 === 0 ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.18)'}
              strokeWidth={i % 3 === 0 ? '2.5' : '1.5'}
              strokeLinecap="round"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}
        {/* Hour hand */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="58"
          stroke="#111111"
          strokeWidth="4.5"
          strokeLinecap="round"
          transform="rotate(-48 100 100)"
        />
        {/* Minute hand */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="36"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinecap="round"
          transform="rotate(-22 100 100)"
        />
        {/* Smoothly ticking red second hand */}
        <motion.g
          style={{ originX: '100px', originY: '100px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <line
            x1="100"
            y1="112"
            x2="100"
            y2="24"
            stroke="#dc2626"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.g>
        <circle cx="100" cy="100" r="4" fill="#111111" />
      </svg>
    </div>
  );
};

/* ===== Main Bento Grid ===== */
export const BenefitsBento: React.FC = () => {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="ap-bento">
      {/* Row 1, Col 1 — Polaroid Experience Fan */}
      <motion.div
        className="ap-bento-tile ap-bento-exp"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="ap-bento-polaroids">
          <div className="ap-bp ap-bp-tl">
            <img src="/images/event-engagements.jpg" alt="" loading="lazy" />
          </div>
          <div className="ap-bp ap-bp-tr">
            <img src="/images/event-cultural.jpg" alt="" loading="lazy" />
          </div>
          <div className="ap-bp ap-bp-bl">
            <img src="/images/journal-backstage.jpg" alt="" loading="lazy" />
          </div>
          <div className="ap-bp ap-bp-br">
            <img src="/images/event-special.jpg" alt="" loading="lazy" />
          </div>
          <div className="ap-bp ap-bp-center">
            <img src="/images/event-weddings.jpg" alt="" loading="lazy" />
          </div>
        </div>
        <h3 className="ap-bento-heading">
          6+ years on
          <br />
          live stages
        </h3>
      </motion.div>

      {/* Row 1, Col 2 — Lens rising from bottom */}
      <motion.div
        className="ap-bento-tile ap-bento-gear"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.08, ease }}
      >
        <h3 className="ap-bento-heading">
          The voice &amp;
          <br />
          stage presence
        </h3>
        <img
          src={BENEFIT_CARDS.lensImage}
          alt="Wireless stage microphone"
          className="ap-bento-gear-img"
          style={{ mixBlendMode: 'multiply' }}
          loading="lazy"
        />
      </motion.div>

      {/* Row 1, Col 3 — Interactive Before/After Slider */}
      <motion.div
        className="ap-bento-tile ap-bento-ba"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.16, ease }}
      >
        <BeforeAfterSlider
          before={BENEFIT_CARDS.editingImages[0]}
          after={BENEFIT_CARDS.editingImages[1]}
        />
        <div className="ap-bento-ba-scrim" />
        <h3 className="ap-bento-heading ap-bento-heading--light">
          On stage &amp;
          <br />
          behind it
        </h3>
      </motion.div>

      {/* Row 2–3, Col 1 — Tall Hands Reaching Card */}
      <motion.div
        className="ap-bento-tile ap-bento-hands-tile"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.08, ease }}
      >
        <div className="ap-bento-hands-stage">
          <img
            src={BENEFIT_CARDS.handsImage1}
            alt=""
            className="ap-hand ap-hand-left"
            loading="lazy"
          />
          <img
            src={BENEFIT_CARDS.handsImage2}
            alt=""
            className="ap-hand ap-hand-right"
            loading="lazy"
          />
        </div>
        <h3 className="ap-bento-heading">
          Audience-first
          <br />
          connection
        </h3>
      </motion.div>

      {/* Row 2, Col 2–3 — Wide Eyes Banner Card */}
      <motion.div
        className="ap-bento-tile ap-bento-eyes-tile"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.14, ease }}
      >
        <div className="ap-bento-eyes-media">
          <img src={BENEFIT_CARDS.storytellingImage} alt="" loading="lazy" />
          <div className="ap-bento-eyes-fade" />
        </div>
        <h3 className="ap-bento-heading ap-bento-heading--sm">
          Energetic, warm
          <br />
          &amp; spontaneous
        </h3>
      </motion.div>

      {/* Row 3, Col 2 — 524 Satisfied Clients + Stars + Avatars */}
      <motion.div
        className="ap-bento-tile ap-bento-stats-tile"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
      >
        <div className="ap-stats-left">
          <div className="ap-stats-stars" aria-label="4.8 out of 5 rating on Justdial">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} size={17} color="#ec5a29" />
            ))}
          </div>
          <div className="ap-stats-num">
            <AnimatedCounter target={500} />+
          </div>
          <p className="ap-stats-label">events hosted • 4.8★ (35)</p>
        </div>

        <div className="ap-stats-avatars">
          {BENEFIT_CARDS.retentionAvatars.slice(0, 4).map((src, i) => (
            <div key={src} className="ap-stats-avatar" style={{ zIndex: i + 1 }}>
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Row 3, Col 3 — 24-hr Turnaround + Analog Clock */}
      <motion.div
        className="ap-bento-tile ap-bento-clock-tile"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.26, ease }}
      >
        <div className="ap-clock-header">
          <ClockClockwiseIcon size={20} color="#000000" />
          <span>Listed since 2016</span>
        </div>
        <AnalogClock />
      </motion.div>
    </div>
  );
};
