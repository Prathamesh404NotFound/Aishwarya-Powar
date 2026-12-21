import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { AUDIENCE_THEMES, FAQ_ITEMS, FAQ_VIDEO, HERO_ASSETS, INTRO_IMAGES, SERVICES, SERVICES_INCLUDED, SITE, WREATH_IMAGES } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { BLOG_POSTS } from '../data/blog';
import { CornerFrame } from '../components/CornerFrame';
import { Button } from '../components/Button';
import { CheckIcon, PlusIcon, StarIcon } from '../components/Icons';
import { BenefitsBento } from '../components/BenefitsBento';
import { ReelsSection } from '../components/ReelsSection';
import { PortfolioStackGrid } from '../components/PortfolioStackGrid';
import { TestimonialMarquee } from '../components/TestimonialMarquee';
import { CTA } from '../components/CTA';

const PHILOSOPHY_WORDS =
  'She doesn’t just speak on stage. She creates the energy of the room. The voice, the connection, the presence, and the moment people remember.'.split(
    ' '
  );

interface PhilosophyWordProps {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}

const PhilosophyWord: React.FC<PhilosophyWordProps> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)']);
  return <motion.span style={{ opacity, filter: blur }}>{word}</motion.span>;
};

const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Beat 1: Left (hoodie portrait) & Right (earrings)
  const b1LeftY = useTransform(scrollYProgress, [0.0, 0.42], ['96vh', '-108vh']);
  const b1RightY = useTransform(scrollYProgress, [0.04, 0.46], ['112vh', '-104vh']);

  // Beat 2: Centered blue flowers portrait
  const b2CenterY = useTransform(scrollYProgress, [0.22, 0.62], ['100vh', '-108vh']);

  // Beat 3: Left (hat/room) & Right (freckles portrait)
  const b3LeftY = useTransform(scrollYProgress, [0.44, 0.80], ['106vh', '-108vh']);
  const b3RightY = useTransform(scrollYProgress, [0.40, 0.78], ['96vh', '-112vh']);

  // Beat 4: Full-width dramatic banner settling in center
  const b4Y = useTransform(scrollYProgress, [0.64, 0.96], ['98vh', '0vh']);
  const b4Scale = useTransform(scrollYProgress, [0.64, 0.96], [0.94, 1]);

  return (
    <section className="ap-intro-scroll" id="introduction" ref={sectionRef}>
      <div className="ap-intro-sticky">
        {/* Centered Sticky Philosophy Text */}
        <div className="ap-intro-text-stage">
          <span className="ap-philosophy-pill">Philosophy</span>
          <p className="ap-philosophy-copy-center">
            {PHILOSOPHY_WORDS.map((word, idx) => {
              const start = 0.02 + (idx / PHILOSOPHY_WORDS.length) * 0.34;
              const end = start + 0.06;
              return (
                <PhilosophyWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
          <p className="ap-philosophy-meta-center">{SITE.copyright}</p>
        </div>

        {/* Parallax Image Beats Scrolling Over Text */}
        <div className="ap-intro-parallax-layer" aria-hidden="true">
          <motion.div className="ap-p-img ap-p-b1-left" style={{ y: b1LeftY }}>
            <img src={INTRO_IMAGES[0].src} alt={INTRO_IMAGES[0].alt} loading="lazy" />
          </motion.div>

          <motion.div className="ap-p-img ap-p-b1-right" style={{ y: b1RightY }}>
            <img src={INTRO_IMAGES[1].src} alt={INTRO_IMAGES[1].alt} loading="lazy" />
          </motion.div>

          <div className="ap-p-center-anchor ap-p-b2-center">
            <motion.div className="ap-p-img-inner" style={{ y: b2CenterY }}>
              <img src={INTRO_IMAGES[2].src} alt={INTRO_IMAGES[2].alt} loading="lazy" />
            </motion.div>
          </div>

          <motion.div className="ap-p-img ap-p-b3-left" style={{ y: b3LeftY }}>
            <img src={INTRO_IMAGES[3].src} alt={INTRO_IMAGES[3].alt} loading="lazy" />
          </motion.div>

          <motion.div className="ap-p-img ap-p-b3-right" style={{ y: b3RightY }}>
            <img src={INTRO_IMAGES[4].src} alt={INTRO_IMAGES[4].alt} loading="lazy" />
          </motion.div>

          <div className="ap-p-center-anchor ap-p-b4-banner">
            <motion.div className="ap-p-img-inner" style={{ y: b4Y, scale: b4Scale }}>
              <img src={INTRO_IMAGES[5].src} alt={INTRO_IMAGES[5].alt} loading="lazy" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface HomePageProps {
  ready?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ ready = true }) => {
  usePageMeta(
    'Aishwarya Powar — Event Anchor & Host',
    'Aishwarya Powar is an event anchor and host from Kolhapur, Maharashtra with 6+ years of experience and 500+ events hosted.'
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const headY = useTransform(heroScroll, [0, 1], [0, 80]);
  const cloudY = useTransform(heroScroll, [0, 1], [0, -40]);
  const titleY = useTransform(heroScroll, [0, 1], [0, 120]);

  const mustRead = BLOG_POSTS.find((p) => p.mustRead) ?? BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.filter((p) => p.id !== mustRead.id);
  const marqueeThemes = [...AUDIENCE_THEMES, ...AUDIENCE_THEMES, ...AUDIENCE_THEMES];

  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="ap-hero" id="hero" ref={heroRef}>
        <div className="ap-nav-sentinel" id="nav-activation" />

        <motion.div
          className="ap-hero-sky"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={HERO_ASSETS.sky} alt="Stage backdrop featuring host portrait" />
        </motion.div>

        <motion.div
          className="ap-hero-container"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <CornerFrame color="#ffffff" size={18} strokeWidth={2} />
          <motion.div style={{ y: titleY }}>
            <motion.h1
              className="ap-hero-title"
              initial={{ opacity: 0, y: 44 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 44 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {SITE.heroName}
            </motion.h1>
          </motion.div>
        </motion.div>

        <div className="ap-hero-cloud">
          <motion.div style={{ y: cloudY, width: '100%', height: '100%' }}>
            <motion.img
              src={HERO_ASSETS.cloud}
              alt=""
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={
                ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.96 }
              }
              transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>

        <div className="ap-hero-head">
          <motion.div style={{ y: headY, height: '100%', display: 'flex', justifyContent: 'center' }}>
            <motion.img
              src={HERO_ASSETS.head}
              alt={SITE.photographerName}
              initial={{ opacity: 0, y: 56, scale: 0.95 }}
              animate={
                ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 56, scale: 0.95 }
              }
              transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>

        <div className="ap-hero-mask" />
      </section>

      {/* ===== Trusted / Wreath Section ===== */}
      <section className="ap-section" id="testimonial">
        <motion.div
          className="ap-trusted"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ap-wreath-row" aria-label="4.8 out of 5 stars on Justdial">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} size={20} />
            ))}
          </div>

          <div className="ap-wreath-avatars">
            {WREATH_IMAGES.map((src, i) => (
              <div key={src} className="ap-wreath-avatar" style={{ zIndex: i + 1 }}>
                <img src={src} alt="" loading="lazy" />
              </div>
            ))}
          </div>

          <h2 className="ap-trusted-title">500+ events hosted since 2016</h2>
          <p className="ap-trusted-sub">
            Based in Kolhapur, Maharashtra — rated 4.8★ across 35 public Justdial ratings with 6+
            years of live stage experience.
          </p>
        </motion.div>
      </section>

      {/* ===== Introduction / Philosophy (Sticky Parallax) ===== */}
      <PhilosophySection />

      {/* ===== Services Section ===== */}
      <section className="ap-section" id="services">
        <div className="ap-container">
          <div className="ap-section-header-row">
            <div className="ap-section-header">
              <span className="ap-eyebrow">
                <span className="ap-eyebrow-dot" />
                Event Identity
              </span>
              <h2 className="type-h2">More than an anchor.</h2>
              <p className="ap-section-desc">
                From weddings and engagements to cultural programs and large special events,
                Aishwarya brings humour, poise, and two-way crowd connection to every gathering.
              </p>
            </div>

            <div className="ap-services-meta-col">
              <p className="type-body-sm" style={{ color: 'rgba(0,0,0,0.48)', fontWeight: 500 }}>
                Signature stage pillars:
              </p>
              <ul className="ap-check-list">
                {SERVICES_INCLUDED.map((item) => (
                  <li key={item} className="ap-check-item">
                    <span className="ap-check-icon">
                      <CheckIcon size={11} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button to="/portfolio" variant="dark">
                Explore events
              </Button>
            </div>
          </div>

          <div className="ap-services-grid">
            {SERVICES.map((svc, idx) => (
              <motion.article
                key={svc.title}
                className="ap-service-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ap-service-img-wrap">
                  <img src={svc.image} alt={svc.alt} loading="lazy" />
                  <CornerFrame color="rgba(255,255,255,0.65)" size={12} strokeWidth={1.5} padding={12} />
                </div>
                <h3 className="ap-service-title">{svc.title}</h3>
                <p className="ap-service-desc">{svc.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Benefits Bento Grid ===== */}
      <section className="ap-section" id="benefits">
        <div className="ap-container">
          <div className="ap-section-header">
            <span className="ap-eyebrow">
              <span className="ap-eyebrow-dot" />
              Brand Essence
            </span>
            <h2 className="type-h2">The voice. The energy. The stage.</h2>
            <p className="ap-section-desc">
              People remember the energy she brings to events — high-energy stage presence, natural
              spontaneity, and an approachable personality built for live crowds.
            </p>
          </div>

          <BenefitsBento />
        </div>
      </section>

      {/* ===== Portfolio Section ===== */}
      <section className="ap-section" id="portfolio">
        <div className="ap-container">
          <div className="ap-section-header-row">
            <div className="ap-section-header">
              <span className="ap-eyebrow">
                <span className="ap-eyebrow-dot" />
                Events
              </span>
              <h2 className="type-h2">Where the stage comes alive</h2>
              <p className="ap-section-desc">
                Event types documented across public listings and reviews — weddings, engagements,
                cultural activities, community gatherings, and special events.
              </p>
            </div>
            <Button to="/portfolio" variant="dark">
              View all events
            </Button>
          </div>

          <div className="ap-logos-wrap">
            <span className="type-label">Public review themes:</span>
            <div className="ap-marquee" aria-label="Audience review themes">
              <div className="ap-marquee-track">
                {marqueeThemes.map((theme, idx) => (
                  <span
                    key={`${theme}-${idx}`}
                    className="ap-tag-pill"
                    style={{
                      padding: '8px 18px',
                      fontSize: 13,
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                      color: '#000000',
                    }}
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <PortfolioStackGrid projects={PORTFOLIO_PROJECTS} />
        </div>
      </section>

      {/* ===== Reels Section ===== */}
      <ReelsSection />

      {/* ===== Testimonials Marquee ===== */}
      <TestimonialMarquee />

      {/* ===== Blog Section ===== */}
      <section className="ap-section" id="blog">
        <div className="ap-container">
          <div className="ap-section-header-row">
            <div className="ap-section-header">
              <span className="ap-eyebrow">
                <span className="ap-eyebrow-dot" />
                Journal
              </span>
              <h2 className="type-h2">The Reel &amp; Stage Story</h2>
              <p className="ap-section-desc">
                On stage, behind the stage, personality, and event memories — stories built to make
                viewers feel like they were right there in the crowd.
              </p>
            </div>
            <Button to="/blog" variant="dark">
              View all articles
            </Button>
          </div>

          {/* Must Read Featured Card */}
          <Link to={`/blog/${mustRead.slug}`} className="ap-blog-featured">
            <div className="ap-blog-featured-img">
              <img src={mustRead.image} alt={mustRead.title} loading="lazy" />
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

          {/* 3-Column Post Grid */}
          <div className="ap-blog-grid">
            {otherPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Link to={`/blog/${post.slug}`} className="ap-blog-card">
                  <div className="ap-blog-card-img">
                    <span
                      className="ap-badge ap-blog-card-badge"
                      style={{ backgroundColor: post.badgeColor }}
                    >
                      {post.category}
                    </span>
                    <img src={post.image} alt={post.title} loading="lazy" />
                  </div>
                  <h3 className="ap-blog-card-title">{post.title}</h3>
                  <p className="ap-blog-card-meta">
                    {post.date} · {post.readTime}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ Section ===== */}
      <section className="ap-section" id="faq">
        <div className="ap-container">
          <div className="ap-faq-grid">
            <div className="ap-faq-left">
              <span className="ap-eyebrow">
                <span className="ap-eyebrow-dot" />
                FAQ
              </span>
              <h2 className="type-h2">Got questions?</h2>
              <p className="ap-section-desc">
                Key details from Aishwarya Powar&apos;s public brand profile and listings. Reach out
                directly for dates and inquiries.
              </p>
              <p className="ap-philosophy-meta" style={{ marginTop: 0 }}>
                {SITE.copyright}
              </p>

              <div className="ap-faq-video-wrap">
                <video src={FAQ_VIDEO} autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>

            <div className="ap-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className={`ap-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="ap-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="ap-faq-icon" aria-hidden="true">
                        <PlusIcon size={16} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="ap-faq-answer">{item.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <CTA />
    </>
  );
};
