import React from "react";
import projects from "./project";   // ✅ correct path
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section id="projects" className="my-5 fade-up">
      <h3 className="mb-4 text-start">Projects</h3>
      <div className="row g-4">
        {projects.map((project, index) => (
          <div className="col-md-4" key={index}>
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
