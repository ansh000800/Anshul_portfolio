import React from 'react';
import { ArrowUpRightIcon, DynamicIcon } from './Icons';

const COMPACT_TAG_LIMIT = 3;

/**
 * Reusable project card supporting both 'featured' (large preview card)
 * and 'compact' (icon-led summary card) layouts.
 */
export default function ProjectCard({ project, variant = 'compact', onSelect }) {
  if (variant === 'featured') {
    return (
      <article className="card card-interactive project-card-featured">
        {project.imageSrc ? (
          <div className="project-preview-box project-preview-image-wrap">
            <img
              src={project.imageSrc}
              alt={`${project.title} preview`}
              className="project-preview-img"
              loading="lazy"
            />
          </div>
        ) : (
          <div
            className="project-preview-box"
            role="img"
            aria-label={`${project.title} — ${project.previewLabel}`}
          >
            <div className="project-preview-topbar">
              <div className="preview-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="preview-badge">{project.category}</span>
            </div>

            <div className="project-preview-wireframe" aria-hidden="true">
              <div className="wireframe-sidebar">
                <div className="wireframe-bar wireframe-bar-accent" />
                <div className="wireframe-bar" />
                <div className="wireframe-bar wireframe-bar-short" />
              </div>
              <div className="wireframe-main">
                <div className="wireframe-bar wireframe-bar-accent" />
                <div className="wireframe-bar" />
                <div className="wireframe-bar wireframe-bar-short" />
              </div>
            </div>

            <p className="project-preview-label">{project.previewLabel}</p>
          </div>
        )}

        <div className="project-card-body">
          <div className="project-card-header">
            <h3 className="project-title">{project.title}</h3>
          </div>
          <p className="project-description">{project.description}</p>

          <div className="project-card-footer">
            <ul className="tag-list" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onSelect(project)}
            >
              <span>View project</span>
              <ArrowUpRightIcon size={15} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  const visibleTags = project.technologies.slice(0, COMPACT_TAG_LIMIT);
  const remainingCount = project.technologies.length - visibleTags.length;

  return (
    <article className="card card-interactive project-card-compact">
      <div className="project-compact-top">
        <span className="project-icon-box" aria-hidden="true">
          <DynamicIcon name={project.icon} size={18} />
        </span>
        <div>
          <span className="project-compact-category">{project.category}</span>
          <h3 className="project-compact-title">{project.title}</h3>
          <p className="project-compact-desc">{project.description}</p>
        </div>
      </div>

      <div className="project-compact-footer">
        <ul className="tag-list" aria-label="Technologies used">
          {visibleTags.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
          {remainingCount > 0 && (
            <li className="tag tag-accent">+{remainingCount}</li>
          )}
        </ul>

        <button
          type="button"
          className="text-link text-link-btn"
          onClick={() => onSelect(project)}
        >
          <span>View project</span>
          <ArrowUpRightIcon size={15} />
        </button>
      </div>
    </article>
  );
}
