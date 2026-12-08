import React from 'react';
import { ArrowUpIcon, SocialIcon } from './Icons';

/**
 * Minimal footer with developer identity, navigation, social links, copyright, and back-to-top anchor.
 */
export default function Footer({ brand, footerNav, socialLinks }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <div className="footer-identity">
            <span className="footer-name">{brand.name}</span>
            {brand.footerDescription && (
              <>
                <span aria-hidden="true">·</span>
                <span>{brand.footerDescription}</span>
              </>
            )}
          </div>
          <p className="footer-copyright">
            &copy; {brand.copyrightYear} {brand.name}. All rights reserved.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul className="footer-nav-list">
            {footerNav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="footer-nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-actions">
          <ul className="footer-socials" aria-label="Social links">
            {socialLinks.map((link) => (
              <li key={link.id}>
                {link.href ? (
                  <a
                    href={link.href}
                    className="social-inline-link"
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={`${link.label}: ${link.displayValue}`}
                  >
                    <SocialIcon id={link.id} size={16} />
                  </a>
                ) : (
                  <span
                    className="social-inline-link is-placeholder"
                    title={`${link.label}: ${link.displayValue}`}
                    aria-label={`${link.label}: ${link.displayValue}`}
                  >
                    <SocialIcon id={link.id} size={16} />
                  </span>
                )}
              </li>
            ))}
          </ul>

          <a href="#home" className="text-link">
            <span>Back to top</span>
            <ArrowUpIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
