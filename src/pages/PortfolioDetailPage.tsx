import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { ArrowLeftIcon } from '../components/Icons';
import { CornerFrame } from '../components/CornerFrame';
import { CTA } from '../components/CTA';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../hooks/usePageMeta';

export const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  usePageMeta(
    index >= 0 ? `${PORTFOLIO_PROJECTS[index].title} — Aishwarya Powar` : 'Not Found — Aishwarya Powar',
    index >= 0 ? PORTFOLIO_PROJECTS[index].description : undefined
  );

  if (index === -1) return <NotFoundPage />;

  const project = PORTFOLIO_PROJECTS[index];
  const nextProject = PORTFOLIO_PROJECTS[(index + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      <section className="ap-section ap-page-top">
        <div className="ap-container">
          <Link to="/portfolio" className="ap-back-link">
            <ArrowLeftIcon size={15} />
            Back
          </Link>

          <motion.div
            className="ap-section-header"
            style={{ maxWidth: 820 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="ap-blog-badges">
              <span className="ap-tag-pill">{project.category}</span>
              <span className="ap-tag-pill">{project.date}</span>
            </div>
            <h1 className="type-h1">{project.title}</h1>
            <p className="ap-section-desc" style={{ maxWidth: 640, fontSize: 18 }}>
              {project.description}
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 180px))',
              gap: 24,
              marginTop: 40,
              paddingTop: 24,
              borderTop: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <div>
              <p className="type-label">Focus</p>
              <p className="type-body" style={{ marginTop: 4 }}>{project.client}</p>
            </div>
            <div>
              <p className="type-label">Location</p>
              <p className="type-body" style={{ marginTop: 4 }}>{project.location}</p>
            </div>
            <div>
              <p className="type-label">Year</p>
              <p className="type-body" style={{ marginTop: 4 }}>{project.year}</p>
            </div>
          </div>

          <div className="ap-detail-gallery">
            {project.gallery.map((img, i) => (
              <motion.div
                key={`${project.id}-${i}`}
                className={`ap-detail-gallery-item ${i === 0 ? 'is-wide' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                style={{ position: 'relative' }}
              >
                <img src={img} alt={`${project.title} highlight ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} />
                {i === 0 && (
                  <CornerFrame color="rgba(255,255,255,0.6)" size={18} strokeWidth={2} padding={16} />
                )}
              </motion.div>
            ))}
          </div>

          <div
            style={{
              marginTop: 72,
              paddingTop: 32,
              borderTop: '1px solid rgba(0,0,0,0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <p className="type-label">Next Event Type</p>
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="type-h2-sm"
                style={{ display: 'inline-block', marginTop: 6 }}
              >
                {nextProject.title} →
              </Link>
            </div>
            <Link to="/portfolio" className="ap-tag-pill" style={{ padding: '10px 18px' }}>
              All events
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
