import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { DynamicIcon } from './Icons';
import SectionHeading from './SectionHeading';

/**
 * Categorized Technical Skills section using clean outlined technology tags.
 */
export default function Skills({ skills }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow={skills.eyebrow}
          title={skills.heading}
          subtitle={skills.subtitle}
          headingId="skills-heading"
        />

        <div className="skills-grid">
          {skills.categories.map((category) => (
            <article key={category.id} className="card skill-card">
              <div className="skill-card-header">
                <span className="skill-icon" aria-hidden="true">
                  <DynamicIcon name={category.icon} size={18} />
                </span>
                <h3 className="skill-category-title">{category.title}</h3>
              </div>

              <ul className="tag-list" aria-label={`${category.title} technologies`}>
                {category.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
