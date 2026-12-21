import React from 'react';
import { NOT_FOUND_IMAGE } from '../data/siteData';
import { Button } from '../components/Button';
import { CornerFrame } from '../components/CornerFrame';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta('Page Not Found — Aishwarya Powar');
  return (
  <section className="ap-section ap-page-top" style={{ minHeight: '85vh', justifyContent: 'center' }}>
    <div
      className="ap-container"
      style={{ alignItems: 'center', textAlign: 'center', gap: 28 }}
    >
      <div
        style={{
          position: 'relative',
          width: 'min(360px, 100%)',
          aspectRatio: '4 / 3',
          borderRadius: 20,
          overflow: 'hidden',
          background: '#f2f4f7',
        }}
      >
        <img
          src={NOT_FOUND_IMAGE}
          alt="404 Page not found"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <CornerFrame color="rgba(255,255,255,0.75)" size={16} strokeWidth={2} padding={14} />
      </div>

      <span className="ap-eyebrow" style={{ marginBottom: 0 }}>
        <span className="ap-eyebrow-dot" />
        Error 404
      </span>
      <h1 className="type-h1">Cue not found</h1>
      <p className="ap-section-desc">
        The page you are looking for might have been moved, renamed, or stepped off stage.
      </p>
      <Button to="/" variant="dark">
        Back to home
      </Button>
    </div>
  </section>
  );
};
