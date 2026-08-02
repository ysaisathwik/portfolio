import React from 'react';
import { education } from './resume';

function About() {
  return (
    <section id="about" className="my-5 fade-up">
      <h3>About Me</h3>
      <div className="row g-4">
        <div className="col-lg-7">
          <p>
            I'm <strong>Y. Sai Sathwik Reddy</strong>, a B.Tech Information Technology
            undergraduate (Class of 2027) with a strong foundation in data structures,
            algorithms, object-oriented design, operating systems and complexity analysis.
          </p>
          <p>
            I work in <strong>C, C++, Java and Python</strong>, and build scalable,
            distributed full-stack applications with <strong>RESTful APIs</strong> and
            relational/NoSQL data systems. I'm comfortable working through ambiguous,
            open-ended problems in fast-paced agile environments and translating them into
            efficient, maintainable software.
          </p>
          <p>
            Alongside coursework I mentor juniors in full-stack development, run code
            reviews, and keep sharpening my problem-solving on LeetCode, HackerRank and
            CodeChef.
          </p>
        </div>

        <div className="col-lg-5">
          <div className="card card-dark p-4 card-hover h-100">
            <h5 className="mb-3">Education</h5>
            {education.map((e) => (
              <div key={e.school} className="edu-item">
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-meta">
                  <span>{e.period}</span>
                  <span className="edu-score">{e.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
