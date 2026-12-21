import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_INFO, FOOTER_PAGES, SITE, SOCIAL_LINKS } from '../data/siteData';
import { CornerFrame } from './CornerFrame';
import { ApertureIcon } from './Icons';

export const Footer: React.FC = () => (
  <footer className="ap-footer-wrap">
    <div className="ap-footer">
      <CornerFrame color="rgba(0, 0, 0, 0.14)" size={14} strokeWidth={1.5} padding={12} />

      <div className="ap-footer-brand">
        <Link to="/" className="ap-footer-logo-row">
          <ApertureIcon size={24} />
          <span>{SITE.brandName}</span>
        </Link>
        <p className="ap-footer-desc">{SITE.footerDescription}</p>
        <p className="ap-footer-credit">{SITE.footerCredit}</p>
      </div>

      <div>
        <h3 className="ap-footer-col-title">Pages</h3>
        <ul className="ap-footer-links">
          {FOOTER_PAGES.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="ap-footer-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ap-footer-col-title">Information</h3>
        <ul className="ap-footer-links">
          {FOOTER_INFO.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="ap-footer-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ap-footer-col-title">Account</h3>
        <ul className="ap-footer-links">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-footer-link"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);
