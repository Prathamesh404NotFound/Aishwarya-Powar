import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { PortfolioProject } from '../data/portfolio';
import { CornerFrame } from './CornerFrame';
import { PlusIcon } from './Icons';

interface StackCardProps {
  project: PortfolioProject;
  isStickyRow: boolean;
  zIndex: number;
}

const StackCard: React.FC<StackCardProps> = ({ project, isStickyRow, zIndex }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], isStickyRow ? [1, 0.96] : [1, 1]);

  return (
    <div
      ref={ref}
      className={`ap-stack-slot ${isStickyRow ? 'is-sticky' : 'is-over'}`}
      style={{ zIndex }}
    >
      <motion.div style={{ scale }}>
        <Link to={`/portfolio/${project.slug}`} className="ap-stack-card">
          <div className="ap-stack-media">
            <img src={project.coverImage} alt={project.title} loading="lazy" />
            <div className="ap-stack-hover-tint" aria-hidden="true" />
            <CornerFrame
              color="rgba(255, 255, 255, 0.92)"
              size={16}
              strokeWidth={1.75}
              className="ap-stack-corners"
            />
            <span className="ap-stack-plus" aria-hidden="true">
              <PlusIcon size={26} color="#ffffff" />
            </span>
          </div>

          <div className="ap-stack-bottom">
            <div>
              <h3 className="ap-stack-title">{project.title}</h3>
              <p className="ap-stack-date">{project.date}</p>
            </div>
            <span className="ap-stack-pill">{project.category}</span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
};

interface PortfolioStackGridProps {
  projects: PortfolioProject[];
}

export const PortfolioStackGrid: React.FC<PortfolioStackGridProps> = ({ projects }) => {
  /* Split into rows of 2 so Row 2 cleanly scrolls up & overlaps Row 1 */
  const rows: PortfolioProject[][] = [];
  for (let i = 0; i < projects.length; i += 2) {
    rows.push(projects.slice(i, i + 2));
  }

  return (
    <div className="ap-stack-rows">
      {rows.map((row, rowIdx) => {
        const isLastRow = rowIdx === rows.length - 1;
        return (
          <div
            key={row.map((p) => p.id).join('-')}
            className={`ap-stack-row ${!isLastRow ? 'is-sticky-row' : 'is-over-row'}`}
            style={{ zIndex: rowIdx + 1 }}
          >
            {row.map((project) => (
              <StackCard
                key={project.id}
                project={project}
                isStickyRow={!isLastRow}
                zIndex={rowIdx + 1}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};
