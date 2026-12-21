import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BLOG_POSTS, type BlogCategory } from '../data/blog';
import { usePageMeta } from '../hooks/usePageMeta';
import { CTA } from '../components/CTA';

const CATEGORIES: Array<'All' | BlogCategory> = ['All', 'On Stage', 'Behind the Stage', 'Personality', 'Event Memories'];

export const BlogPage: React.FC = () => {
  usePageMeta(
    'Journal — Aishwarya Powar',
    'On stage, behind the stage, personality, and event memories from live host Aishwarya Powar.'
  );
  const [selected, setSelected] = useState<'All' | BlogCategory>('All');
  const mustRead = BLOG_POSTS.find((p) => p.mustRead) ?? BLOG_POSTS[0];
  const filtered =
    selected === 'All'
      ? BLOG_POSTS.filter((p) => p.id !== mustRead.id)
      : BLOG_POSTS.filter((p) => p.category === selected);

  return (
    <>
      <section className="ap-section ap-page-top">
        <div className="ap-container">
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Journal
            </span>
            <h1 className="type-h1">The Reel &amp; Stage Story</h1>
            <p className="ap-section-desc">
              On stage, behind the stage, personality, and event memories — stories built around
              energy, connection, and live presence.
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
                      layoutId="blog-filter-morph"
                      className="ap-morph-filter-bg"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                </button>
              );
            })}
          </div>

          {selected === 'All' && (
            <Link to={`/blog/${mustRead.slug}`} className="ap-blog-featured">
              <div className="ap-blog-featured-img">
                <img src={mustRead.image} alt={mustRead.title} />
              </div>
              <div className="ap-blog-featured-body">
                <div className="ap-blog-badges">
                  <span className="ap-badge ap-badge-soft">Must Read</span>
                  <span className="ap-badge" style={{ backgroundColor: mustRead.badgeColor }}>
                    {mustRead.category}
                  </span>
                </div>
                <h2 className="type-h2-sm">{mustRead.title}</h2>
                <p className="ap-section-desc">{mustRead.description}</p>
                <p className="ap-blog-card-meta">By {mustRead.author} ©</p>
              </div>
            </Link>
          )}

          <div className="ap-blog-grid" style={{ marginTop: 32 }}>
            {filtered.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link to={`/blog/${post.slug}`} className="ap-blog-card">
                  <div className="ap-blog-card-img">
                    <span
                      className="ap-badge ap-blog-card-badge"
                      style={{ backgroundColor: post.badgeColor }}
                    >
                      {post.category}
                    </span>
                    <img src={post.image} alt={post.title} />
                  </div>
                  <h2 className="ap-blog-card-title">{post.title}</h2>
                  <p className="ap-blog-card-meta">
                    {post.date} · {post.readTime}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
