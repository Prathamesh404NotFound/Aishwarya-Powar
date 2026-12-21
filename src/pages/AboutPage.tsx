import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_GEAR, ABOUT_IMAGES, SITE } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { CornerFrame } from '../components/CornerFrame';
import { CTA } from '../components/CTA';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About — Aishwarya Powar',
    'Learn about Kolhapur-based event anchor and host Aishwarya Powar — 6+ years of experience and 500+ events hosted.'
  );
  return (
  <>
    <section className="ap-section ap-page-top">
      <div className="ap-container">
        <motion.div
          className="ap-section-header"
          style={{ maxWidth: 820 }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="ap-eyebrow">
            <span className="ap-eyebrow-dot" />
            About me
          </span>
          <h1 className="type-h1">Aishwarya Powar</h1>
          <p className="ap-section-desc" style={{ maxWidth: 620, fontSize: 18 }}>
            Event Anchor &amp; Host from Kolhapur, Maharashtra — bringing energy, connection, and
            personality to the stage.
          </p>
          <div style={{ marginTop: 8 }}>
            <Button to="/portfolio" variant="dark">
              Explore events
            </Button>
          </div>
        </motion.div>

        <div className="ap-about-grid">
          <div
            className="ap-about-img"
            style={{
              position: 'relative',
              background: 'radial-gradient(circle at 50% 25%, #2b231d 0%, #111111 72%)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <img
              src={ABOUT_IMAGES.portrait}
              alt={SITE.photographerName}
              style={{ width: 'auto', height: '94%', maxWidth: '100%', objectFit: 'contain' }}
            />
            <CornerFrame color="rgba(255,255,255,0.65)" size={16} strokeWidth={2} padding={16} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p className="type-body-lg" style={{ lineHeight: 1.45 }}>
              Aishwarya Powar is an event anchor and host associated with the Kolhapur event
              ecosystem. Her public professional profile describes 6+ years of experience and 500+
              events hosted.
            </p>
            <p className="ap-section-desc" style={{ maxWidth: 'none', fontSize: 16 }}>
              Her public Justdial business listing states an establishment year of 2016 and displays
              a 4.8 rating based on 35 ratings alongside 103 photos. From weddings and engagements
              to cultural, community, and special events, every appearance focuses on energy,
              humour, spontaneity, and authentic audience connection.
            </p>

            <blockquote
              style={{
                marginTop: 16,
                padding: 28,
                borderRadius: 16,
                background: '#f2f4f7',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            >
              <p className="type-body" style={{ lineHeight: 1.65 }}>
                &ldquo;She doesn&apos;t just speak on stage. She creates the energy of the room.
                She isn&apos;t simply part of the event — she helps create the moment people
                remember.&rdquo;
              </p>
              <footer style={{ marginTop: 16 }}>
                <div className="ap-testimonial-name">The Voice. The Energy. The Connection.</div>
                <div className="ap-testimonial-role">Brand Essence • Kolhapur, Maharashtra</div>
              </footer>
            </blockquote>
          </div>
        </div>

        <div style={{ marginTop: 88 }}>
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Social Personality
            </span>
            <h2 className="type-h2">Energy, warmth &amp; presence</h2>
          </div>

          <div className="ap-gear-grid">
            {ABOUT_GEAR.map((item) => (
              <div key={item.name} className="ap-gear-card">
                <h3 className="ap-gear-name">{item.name}</h3>
                <p className="ap-gear-desc">{item.description}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 40,
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: 20,
              overflow: 'hidden',
              background: '#f2f4f7',
            }}
          >
            <img
              src={ABOUT_IMAGES.secondary}
              alt="Live stage hosting setup"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
    <CTA />
  </>
  );
};
