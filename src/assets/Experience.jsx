import React from 'react';
import { experience } from './resume';

function Experience() {
  return (
    <section id="experience" className="my-5 fade-up">
      <h3>Experience</h3>
      <div className="timeline">
        {experience.map((job) => (
          <div key={job.role} className="timeline-item">
            <div className="card card-dark p-4 card-hover">
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                <h5 className="mb-0">{job.role}</h5>
                <span className="period-pill">{job.period}</span>
              </div>
              <ul className="mb-0 mt-2">
                {job.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
