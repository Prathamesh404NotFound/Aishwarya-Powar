import React from 'react';
import { CTA } from '../components/CTA';
import { usePageMeta } from '../hooks/usePageMeta';

export const TermsPage: React.FC = () => {
  usePageMeta('Terms & Conditions — Aishwarya Powar');
  return (
  <>
    <section className="ap-section ap-page-top">
      <div className="ap-container">
        <div className="ap-section-header">
          <span className="ap-eyebrow">
            <span className="ap-eyebrow-dot" />
            Last Updated: April 2025
          </span>
          <h1 className="type-h1">Terms &amp; Conditions</h1>
        </div>

        <article className="ap-article-body">
          <p>
            By using this website, you agree to the following terms and conditions. If you do not
            agree with any part of these terms, please do not use the site.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All content on this site, including images, reels, text, design, and layout, is the
            intellectual property of Aishwarya Powar and is protected by copyright laws. You may not
            copy, reproduce, or distribute any part of this website without written permission.
          </p>

          <h2>Booking &amp; Liability</h2>
          <p>
            All hosting inquiries submitted through this website are non-binding until confirmed by
            a signed agreement and retainer. While we strive to keep schedule information accurate,
            availability is subject to change without prior notice.
          </p>

          <h2>Event Materials</h2>
          <p>
            Scripts, speaker bios, and run-of-show documents shared with us remain your
            responsibility to verify for accuracy prior to live delivery.
          </p>

          <h2>Changes to These Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of the website after changes
            are made will constitute your acceptance of those changes.
          </p>
        </article>
      </div>
    </section>
    <CTA />
  </>
  );
};
