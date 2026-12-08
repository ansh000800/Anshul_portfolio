import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { DynamicIcon } from './Icons';
import SectionHeading from './SectionHeading';

/**
 * Two-column About section pairing bio and development approach with three project/internship counts.
 */
export default function About({ about }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.heading}
          headingId="about-heading"
        />

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={`about-p-${index}`}
                className={index === 0 ? 'about-lead' : 'about-philosophy'}
              >
                {paragraph}
              </p>
            ))}

            <div className="about-approach">
              <h3 className="about-approach-heading">{about.approachHeading}</h3>
              <p className="about-philosophy">{about.approach}</p>
            </div>
          </div>

          <div className="about-stats" aria-label="Project and internship summary">
            {about.stats.map((stat) => (
              <article key={stat.id} className="card stat-card">
                <span className="stat-icon" aria-hidden="true">
                  <DynamicIcon name={stat.icon} size={18} />
                </span>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
