import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectCard({ title, desc, tech, github, live, featured }) {
  return (
    <div className="card card-dark p-4 card-hover h-100 project-card">
      <div className="d-flex justify-content-between align-items-start gap-2">
        <h5 className="mb-0">{title}</h5>
        {featured && <span className="featured-pill">Featured</span>}
      </div>

      <p className="small text-muted mt-3">{desc}</p>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {tech.map((t) => (
          <span key={t} className="tech-tag">
            {t}
          </span>
        ))}
      </div>

      <div className="d-flex gap-2 mt-auto">
        {github && (
          <a href={github} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm">
            <FaGithub className="me-2" />
            Code
          </a>
        )}
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className="btn btn-success btn-sm">
            <FaExternalLinkAlt className="me-2" />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
