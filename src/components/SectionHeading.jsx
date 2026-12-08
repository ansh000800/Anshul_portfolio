import React from 'react';

/**
 * Reusable editorial section heading with optional eyebrow, subtitle, and right-aligned action.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  headingId,
  action = null,
}) {
  return (
    <div className="section-header">
      <div className="section-header-text">
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="section-header-action">{action}</div>}
    </div>
  );
}
