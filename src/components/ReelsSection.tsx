import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { getReelEmbedUrl, REELS, type ReelCategory } from '../data/reels';
import { CornerFrame } from './CornerFrame';
import { ArrowUpRightIcon } from './Icons';

const REEL_FILTERS: Array<'All' | ReelCategory> = [
  'All',
  'On Stage',
  'Behind the Stage',
  'Weddings',
  'Events',
];

const ChevronIcon: React.FC<{ dir: 'left' | 'right' }> = ({ dir }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {dir === 'left' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

export const ReelsSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ReelCategory>('All');
  const railRef = useRef<HTMLDivElement>(null);

  const filtered = filter === 'All' ? REELS : REELS.filter((r) => r.category === filter);

  const scrollRail = (direction: 'left' | 'right') => {
    const el = railRef.current;
    if (!el) return;
    const step = 364;
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  return (
    <section className="ap-section" id="reels">
      <div className="ap-container">
        <div className="ap-section-header-row">
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Reels
            </span>
            <h2 className="type-h2">Moments in motion</h2>
            <p className="ap-section-desc">
              HOOK → PERSONALITY → CROWD → ENERGY → MOMENT. Play every live hosting reel directly
              below — swipe or use arrows to browse.
            </p>
          </div>

          <div className="ap-reel-controls">
            <div className="ap-reel-filters">
              {REEL_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className="ap-tag-pill ap-morph-filter"
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      background: 'transparent',
                      color: active ? '#ffffff' : 'rgba(0,0,0,0.56)',
                      padding: '8px 14px',
                      fontSize: 13,
                      position: 'relative',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="reels-filter-morph"
                        className="ap-morph-filter-bg"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="ap-reel-arrows">
              <button
                type="button"
                className="ap-reel-arrow-btn"
                onClick={() => scrollRail('left')}
                aria-label="Scroll reels left"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                className="ap-reel-arrow-btn"
                onClick={() => scrollRail('right')}
                aria-label="Scroll reels right"
              >
                <ChevronIcon dir="right" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Live Reels Rail — every card embeds the real playable Reel */}
        <div className="ap-reels-rail" ref={railRef}>
          {filtered.map((reel, idx) => (
            <motion.article
              key={reel.id}
              className="ap-reel-live-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="ap-reel-live-frame">
                <CornerFrame
                  color="rgba(0, 0, 0, 0.16)"
                  size={12}
                  strokeWidth={1.5}
                  padding={6}
                  className="ap-reel-live-corners"
                />

                {reel.sourceType === 'mp4' ? (
                  <video
                    src={reel.videoUrl}
                    poster={reel.posterImage}
                    controls
                    loop
                    playsInline
                    preload="metadata"
                    className="ap-reel-embed-el"
                  />
                ) : (
                  <iframe
                    src={getReelEmbedUrl(reel)}
                    title={reel.title}
                    className="ap-reel-embed-el"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                )}
              </div>

              <div className="ap-reel-live-footer">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="ap-badge" style={{ backgroundColor: reel.badgeColor }}>
                    {reel.category}
                  </span>
                  <span className="ap-reel-live-title">{reel.title}</span>
                </div>
                {reel.externalUrl && (
                  <a
                    href={reel.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-reel-live-link"
                    aria-label={`Open ${reel.title} on Instagram`}
                  >
                    <span>IG</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
