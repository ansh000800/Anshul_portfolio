import React from 'react';
import { ArrowRightIcon, DownloadIcon, SocialIcon } from './Icons';

/**
 * Two-column editorial hero section with developer introduction on the left
 * and a balanced minimal workspace visual on the right.
 */
export default function Hero({ hero, resume, socialLinks }) {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{hero.availabilityText}</span>
          </p>

          <h1 id="hero-heading" className="hero-heading">
            {hero.name}
          </h1>
          <p className="hero-role">{hero.title}</p>
          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn btn-primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRightIcon size={16} />
            </a>
            <a
              href={resume.href}
              download={resume.fileName}
              className="btn btn-secondary"
            >
              <DownloadIcon size={16} />
              <span>{resume.downloadLabel}</span>
            </a>
          </div>

          <ul className="hero-links" aria-label="Primary developer links">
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
                    <span>{link.label}</span>
                  </a>
                ) : (
                  <span
                    className="social-inline-link is-placeholder"
                    title={`${link.label} — ${link.displayValue}`}
                    aria-label={`${link.label}: ${link.displayValue}`}
                  >
                    <SocialIcon id={link.id} size={16} />
                    <span>{link.label}</span>
                    <span className="link-pending-note">(Pending)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-visual">
          <div className="hero-visual-frame">
            <img
              src={hero.workspaceImage.src}
              alt={hero.workspaceImage.alt}
              className="hero-visual-img"
              width="800"
              height="800"
              decoding="async"
            />
          </div>
          {hero.workspaceImage.caption && (
            <figcaption className="hero-visual-caption">
              {hero.workspaceImage.caption}
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
