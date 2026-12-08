import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRightIcon, ArrowUpRightIcon, PhoneIcon, SocialIcon } from './Icons';

/**
 * Minimal Contact section with direct email, phone, and configurable social links.
 */
export default function Contact({ contact, socialLinks }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-card">
          <div className="contact-copy">
            <span className="section-eyebrow">{contact.eyebrow}</span>
            <h2 id="contact-heading">{contact.heading}</h2>
            <p>{contact.description}</p>

            <div className="contact-cta-wrap">
              <a href={contact.ctaHref} className="btn btn-primary">
                <span>{contact.ctaLabel}</span>
                <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <div className="contact-channels" aria-label="Direct contact information">
            {socialLinks.map((link) =>
              link.href ? (
                <a
                  key={link.id}
                  href={link.href}
                  className="contact-channel-link"
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  <span className="contact-channel-info">
                    <span className="contact-channel-icon" aria-hidden="true">
                      <SocialIcon id={link.id} size={17} />
                    </span>
                    <span>
                      <span className="contact-channel-label">{link.label}</span>
                      <span className="contact-channel-value">{link.displayValue}</span>
                    </span>
                  </span>
                  <ArrowUpRightIcon size={16} />
                </a>
              ) : (
                <div
                  key={link.id}
                  className="contact-channel-link is-placeholder"
                >
                  <span className="contact-channel-info">
                    <span className="contact-channel-icon" aria-hidden="true">
                      <SocialIcon id={link.id} size={17} />
                    </span>
                    <span>
                      <span className="contact-channel-label">{link.label}</span>
                      <span className="contact-channel-value is-muted">
                        {link.displayValue}
                      </span>
                    </span>
                  </span>
                </div>
              )
            )}

            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="contact-channel-link"
              >
                <span className="contact-channel-info">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <PhoneIcon size={17} />
                  </span>
                  <span>
                    <span className="contact-channel-label">Phone</span>
                    <span className="contact-channel-value">{contact.phone}</span>
                  </span>
                </span>
                <ArrowUpRightIcon size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
