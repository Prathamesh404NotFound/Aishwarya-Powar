import React from 'react';
import { CTA } from '../components/CTA';
import { usePageMeta } from '../hooks/usePageMeta';

export const PrivacyPolicyPage: React.FC = () => {
  usePageMeta('Privacy Policy — Aishwarya Powar');
  return (
  <>
    <section className="ap-section ap-page-top">
      <div className="ap-container">
        <div className="ap-section-header">
          <span className="ap-eyebrow">
            <span className="ap-eyebrow-dot" />
            Last Updated: April 2025
          </span>
          <h1 className="type-h1">Privacy Policy</h1>
        </div>

        <article className="ap-article-body">
          <p>
            Aishwarya Powar (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your
            privacy and is committed to protecting your personal information. This policy explains
            what data we collect, how we use it, and your rights.
          </p>

          <h2>Information We Collect</h2>
          <p>
            When you visit our website or contact us, we may collect your name, email address, and
            any details you provide through forms or messages. We also collect basic usage data such
            as your IP address, browser type, pages visited, and time spent on the site. We use
            cookies and similar technologies to help improve your experience.
          </p>

          <h2>How We Use Your Information</h2>
          <p>
            We use this information to respond to inquiries, provide support, improve and optimize
            the site, send occasional updates or promotional content with your permission, and comply
            with legal requirements.
          </p>

          <h2>Sharing Your Information</h2>
          <p>
            We do not sell or rent your information. We may share data with trusted service
            providers who help us run this website, such as hosting or email platforms. We may also
            share information if required by law or to protect our legal rights.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access the personal data we hold about you, request corrections to
            inaccurate information, opt out of marketing emails, and request deletion of your data
            where legally applicable. To make a request, reach out through our contact form.
          </p>

          <h2>Data Security</h2>
          <p>
            We take reasonable steps to protect your data, but no system is completely secure. By
            using this site, you accept the inherent risks of online communication.
          </p>

          <h2>External Links</h2>
          <p>
            This website may contain links to other websites. We are not responsible for the content
            or privacy practices of external sites.
          </p>
        </article>
      </div>
    </section>
    <CTA />
  </>
  );
};
