import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BLOG_POSTS } from '../data/blog';
import { ArrowLeftIcon } from '../components/Icons';
import { CTA } from '../components/CTA';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../hooks/usePageMeta';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  usePageMeta(
    post ? `${post.title} — Aishwarya Powar` : 'Not Found — Aishwarya Powar',
    post?.description
  );

  if (!post) return <NotFoundPage />;

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="ap-section ap-page-top">
        <div className="ap-container">
          <Link to="/blog" className="ap-back-link">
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
              <span className="ap-badge" style={{ backgroundColor: post.badgeColor }}>
                {post.category}
              </span>
              <span className="ap-tag-pill">
                {post.date} · {post.readTime}
              </span>
            </div>
            <h1 className="type-h1" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
              {post.title}
            </h1>
            <p className="ap-section-desc" style={{ maxWidth: 640, fontSize: 18 }}>
              {post.description}
            </p>
            <p className="ap-blog-card-meta">By {post.author} ©</p>
          </motion.div>

          <div
            style={{
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: 20,
              overflow: 'hidden',
              marginTop: 40,
              background: '#f2f4f7',
            }}
          >
            <img
              src={post.image}
              alt={post.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <article className="ap-article-body">
            {post.headings[0] && <h2>{post.headings[0]}</h2>}
            {post.paragraphs.map((p, idx) => {
              const showSub =
                post.subheadings.length > 0 &&
                idx > 0 &&
                idx % 3 === 0 &&
                Math.floor(idx / 3) - 1 < post.subheadings.length;
              const subIdx = Math.floor(idx / 3) - 1;
              return (
                <React.Fragment key={idx}>
                  {showSub && <h3>{post.subheadings[subIdx]}</h3>}
                  <p>{p}</p>
                </React.Fragment>
              );
            })}
          </article>

          <div
            style={{
              marginTop: 80,
              paddingTop: 48,
              borderTop: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <h2 className="type-h2-sm" style={{ marginBottom: 24 }}>
              More from the journal
            </h2>
            <div className="ap-blog-grid">
              {related.map((item) => (
                <Link key={item.id} to={`/blog/${item.slug}`} className="ap-blog-card">
                  <div className="ap-blog-card-img">
                    <span
                      className="ap-badge ap-blog-card-badge"
                      style={{ backgroundColor: item.badgeColor }}
                    >
                      {item.category}
                    </span>
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <h3 className="ap-blog-card-title">{item.title}</h3>
                  <p className="ap-blog-card-meta">
                    {item.date} · {item.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
};
