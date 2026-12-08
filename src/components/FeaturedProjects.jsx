import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRightIcon } from './Icons';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SectionHeading from './SectionHeading';

/**
 * Featured Projects section using a 65% / 35% mixed editorial grid on desktop
 * plus a toggleable archive grid for "View All Projects".
 */
export default function FeaturedProjects({ projects }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section projects-section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow={projects.eyebrow}
          title={projects.heading}
          subtitle={projects.subtitle}
          headingId="projects-heading"
          action={
            <button
              type="button"
              className="text-link text-link-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? 'Show Fewer Projects' : 'View All Projects'}</span>
              <ArrowRightIcon size={16} />
            </button>
          }
        />

        <div className="projects-showcase">
          <ProjectCard
            project={projects.featured}
            variant="featured"
            onSelect={setSelectedProject}
          />

          <div className="projects-secondary-stack">
            {projects.secondary.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="compact"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>

        {showAll && (
          <div className="projects-archive-grid" aria-label="Additional project placeholders">
            {projects.archive.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="compact"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
