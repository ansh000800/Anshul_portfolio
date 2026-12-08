import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

/**
 * Vertical experience timeline supporting role title, company, location,
 * date badges, summary, and optional responsibility bullets.
 */
export default function Experience({ experience }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow={experience.eyebrow}
          title={experience.heading}
          subtitle={experience.subtitle}
          headingId="experience-heading"
        />

        <ol className="timeline">
          {experience.items.map((item) => (
            <li key={item.id} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <article className="card timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-meta">
                      {item.company} · {item.location}
                    </p>
                  </div>
                  <span className="timeline-date-badge">{item.dates}</span>
                </div>

                <p className="timeline-description">{item.description}</p>

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="timeline-bullets">
                    {item.bullets.map((bullet, index) => (
                      <li key={`${item.id}-bullet-${index}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
