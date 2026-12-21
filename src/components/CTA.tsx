import React from 'react';
import { motion } from 'framer-motion';
import { CTA_IMAGES, SOCIAL_LINKS } from '../data/siteData';
import { Button } from './Button';
import { ArrowUpRightIcon } from './Icons';

export const CTA: React.FC = () => (
  <section className="ap-cta-section">
    <motion.div
      className="ap-cta-inner"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="ap-cta-cards" aria-hidden="true">
        <div className="ap-cta-card-img is-left">
          <img src={CTA_IMAGES[0]} alt="" loading="lazy" />
        </div>
        <div className="ap-cta-card-img is-center">
          <img src={CTA_IMAGES[1]} alt="" loading="lazy" />
        </div>
        <div className="ap-cta-card-img is-right">
          <img src={CTA_IMAGES[2]} alt="" loading="lazy" />
        </div>
      </div>

      <h2 className="type-h2 ap-cta-title">
        Where the crowd becomes part of the show
      </h2>
      <p className="ap-cta-sub">
        Your event. Her stage. Reach out from anywhere in Kolhapur and beyond to bring energy,
        connection, and personality to your next gathering.
      </p>

      <Button to="/contact" variant="dark">
        Let&apos;s set the stage
      </Button>

      <div className="ap-socials-row">
        {SOCIAL_LINKS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-social-pill"
          >
            <span>{s.label}</span>
            <ArrowUpRightIcon size={14} />
          </a>
        ))}
      </div>
    </motion.div>
  </section>
);
