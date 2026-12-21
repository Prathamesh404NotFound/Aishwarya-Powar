import React from 'react';
import { TESTIMONIALS } from '../data/siteData';

export const TestimonialMarquee: React.FC = () => {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="ap-testimonials-section" id="testimonials">
      <div className="ap-testimonials-head">
        <div className="ap-container">
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Audience Perception
            </span>
            <h2 className="type-h2">What audiences remember</h2>
            <p className="ap-section-desc">
              Recurring themes from public reviews — reflecting a 4.8 rating across 35 Justdial
              ratings. These represent review themes, not independent performance claims.
            </p>
          </div>
        </div>
      </div>

      <div className="ap-marquee" aria-label="Client testimonials">
        <div className="ap-marquee-track is-slow">
          {doubled.map((t, idx) => (
            <article key={`${t.name}-${idx}`} className="ap-testimonial-card">
              <p className="ap-testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="ap-testimonial-author">
                <div
                  className="ap-testimonial-avatar"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#111111',
                    color: '#ffffff',
                    fontSize: 15,
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                  }}
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="ap-testimonial-name">{t.name}</div>
                  <div className="ap-testimonial-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
