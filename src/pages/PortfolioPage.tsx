import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';
import { PortfolioStackGrid } from '../components/PortfolioStackGrid';
import { CTA } from '../components/CTA';

const CATEGORIES = ['All', 'Weddings & Engagements', 'Cultural & Community', 'Special Events'];

export const PortfolioPage: React.FC = () => {
  usePageMeta(
    'Events — Aishwarya Powar',
    'Weddings, engagements, cultural programs, community gatherings, and special events hosted by Aishwarya Powar.'
  );
  const [selected, setSelected] = useState('All');
  const filtered =
    selected === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selected);

  return (
    <>
      <section className="ap-section ap-page-top">
        <div className="ap-container">
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Event Identity
            </span>
            <h1 className="type-h1">Stages &amp; event types</h1>
            <p className="ap-section-desc">
              Weddings, engagements, cultural programs, community gatherings, and customized special
              events across Kolhapur and beyond.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 32 }}>
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className="ap-tag-pill ap-morph-filter"
                  style={{
                    border: 'none',
                    cursor: 'pointer',
                    background: 'transparent',
                    color: active ? '#ffffff' : 'rgba(0,0,0,0.56)',
                    padding: '8px 16px',
                    fontSize: 13,
                    position: 'relative',
                    transition: 'color 0.25s ease',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter-morph"
                      className="ap-morph-filter-bg"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 40 }}>
            <PortfolioStackGrid projects={filtered} />
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
