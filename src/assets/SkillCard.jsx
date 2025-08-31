import React from 'react';

function SkillCard({ category }) {
  return (
    <div className="card card-dark p-3 card-hover h-100">
      <h5 className="mb-3">{category.title}</h5>
      <div className="d-flex flex-wrap gap-4 justify-content-center">
        {category.skills.map((s, i) => (
          <div key={i} className="text-center">
            <img src={s.img} alt={s.name} width="50" height="50" className="mb-2 skill-icon" />
            <div>{s.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillCard;
