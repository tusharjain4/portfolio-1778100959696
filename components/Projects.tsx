'use client';
import React from 'react';
import { Project } from '@/types/portfolio';

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const projectImages = [
    '/assets/images/img_rectangle_369.png',
    '/assets/images/img_rectangle_369_396x836.png',
    '/assets/images/img_rectangle_369_1.png',
  ];

  return (
    <section id="projects" className="works-section">
      <div className="works-content">
        <h2 className="works-title">My Works</h2>
        <div role="list">
          {projects.map((project, index) => (
            <article key={index} className="project-item" role="listitem">
              <div className="project-info">
                <h3 className="project-title">{project.name}</h3>
                <div className="project-keywords">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="keyword">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <img
                src={projectImages[index % projectImages.length]}
                alt={`Screenshot of ${project.name}`}
                className="project-image"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;