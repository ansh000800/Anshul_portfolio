import React from 'react';

/**
 * Left column card inside Education & Certifications displaying degree details.
 */
export default function Education({ degreeCard }) {
  return (
    <div>
      <h3 className="credential-column-heading">Education</h3>
      <article className="card education-card">
        <h4 className="education-degree">{degreeCard.degree}</h4>
        {degreeCard.specialization && (
          <p className="education-specialization">{degreeCard.specialization}</p>
        )}
        <p className="education-institution">{degreeCard.institution}</p>
        <div className="education-details">
          <span>{degreeCard.duration}</span>
          {degreeCard.cgpa && <span className="education-gpa">{degreeCard.cgpa}</span>}
        </div>
      </article>
    </div>
  );
}
