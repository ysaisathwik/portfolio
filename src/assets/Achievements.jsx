import React from 'react';
import { FaCertificate, FaTrophy, FaUsers } from 'react-icons/fa';
import { certifications, activities, competitive } from './resume';

function Achievements() {
  return (
    <section id="achievements" className="my-5 fade-up">
      <h3>Certifications &amp; Activities</h3>
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card card-dark p-4 card-hover h-100">
            <h5 className="mb-3">
              <FaCertificate className="me-2 text-warning" />
              Certifications
            </h5>
            <ul className="list-unstyled mb-0">
              {certifications.map((c) => (
                <li key={c.name} className="cert-item">
                  <span className="cert-name">{c.name}</span>
                  <span className="cert-issuer">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card card-dark p-4 card-hover h-100">
            <h5 className="mb-3">
              <FaTrophy className="me-2 text-warning" />
              Competitive Programming
            </h5>
            <p className="small text-muted mb-0">{competitive}</p>
          </div>
        </div>

        <div className="col-12">
          <div className="card card-dark p-4 card-hover">
            <h5 className="mb-3">
              <FaUsers className="me-2 text-info" />
              Leadership &amp; Activities
            </h5>
            <div className="d-flex flex-wrap gap-2">
              {activities.map((a) => (
                <span key={a} className="chip">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
