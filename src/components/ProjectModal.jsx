import React, { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons';

/**
 * Accessible modal displaying full project details (problem, solution,
 * key features, technologies, and configurable repository/demo links).
 */
export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="section-eyebrow">{project.category}</span>
            <h3 id="project-modal-title" className="project-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            aria-label="Close project details"
            onClick={onClose}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="project-description">{project.description}</p>

          {(project.problem || project.solution) && (
            <div className="modal-case-grid">
              {project.problem && (
                <div className="modal-case-block">
                  <h4 className="modal-subheading">Problem</h4>
                  <p className="modal-text">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="modal-case-block">
                  <h4 className="modal-subheading">Solution</h4>
                  <p className="modal-text">{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div>
              <h4 className="modal-subheading">Key Features</h4>
              <ul className="timeline-bullets modal-feature-list">
                {project.features.map((feature, index) => (
                  <li key={`${project.id}-feat-${index}`}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="modal-subheading">Technologies</h4>
            <ul className="tag-list modal-tag-list" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li key={tech} className="tag tag-accent">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-links-bar">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GitHubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={15} />
              </a>
            ) : (
              <span className="modal-placeholder-note">
                GitHub Link: To be provided later
              </span>
            )}

            {project.liveDemoUrl !== null &&
              (project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Live Demo</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              ) : (
                <span className="modal-placeholder-note">
                  Live Demo: To be provided later
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
