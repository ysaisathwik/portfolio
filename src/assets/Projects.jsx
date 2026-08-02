import React from 'react';
import projects from './project';
import ProjectCard from './ProjectCard';

function Projects() {
  return (
    <section id="projects" className="my-5 fade-up">
      <h3>Projects</h3>
      <div className="row g-4">
        {projects.map((project) => (
          <div className="col-md-6" key={project.title}>
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
