import React from "react";

function ProjectCard({ title, desc, tech, github, live }) {
  return (
    <div className="card card-dark p-4 card-hover h-100">
      <h5>{title}</h5>
      <p className="small text-muted">{desc}</p>
      <p><strong>Tech:</strong> {tech}</p>

      <div className="d-flex gap-2">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary"
        >
          🔗 GitHub Repo
        </a>

        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="btn btn-success"
          >
            🚀 Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
