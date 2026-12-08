import React, { useState } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

const VISIBLE_COUNT = 4;

/**
 * Right column list inside Education & Superbadges displaying clickable
 * Salesforce Trailhead Superbadges with an expandable "View All" toggle.
 */
export default function Certifications({ certifications }) {
  const [showAll, setShowAll] = useState(false);
  const hasMore = certifications.length > VISIBLE_COUNT;
  const displayed = showAll
    ? certifications
    : certifications.slice(0, VISIBLE_COUNT);

  return (
    <div>
      <div className="credentials-subhead">
        <h3 className="credential-column-heading">Superbadges</h3>
        {hasMore && (
          <button
            type="button"
            className="text-link text-link-btn"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>{showAll ? 'Show Fewer' : 'View All'}</span>
            <ArrowRightIcon size={15} />
          </button>
        )}
      </div>

      <div className="certifications-grid">
        {displayed.map((cert) => (
          <a
            key={cert.id}
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-interactive certification-card certification-link"
            aria-label={`${cert.title} — View on Salesforce Trailhead`}
          >
            <span className="certification-title">{cert.title}</span>
            <span className="text-link">
              <span>Trailhead</span>
              <ArrowUpRightIcon size={14} />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
