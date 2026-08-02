import React from 'react';

function SkillCard({ category }) {
  return (
    <div className="card card-dark p-3 card-hover h-100">
      <h5 className="mb-3">{category.title}</h5>

      {category.skills && (
        <div className="d-flex flex-wrap gap-4 justify-content-center">
          {category.skills.map((s) => (
            <div key={s.name} className="text-center skill-item">
              <img
                src={s.img}
                alt={s.name}
                width="46"
                height="46"
                loading="lazy"
                className={`mb-2 skill-icon${s.invert ? ' skill-icon-invert' : ''}`}
              />
              <div className="small">{s.name}</div>
            </div>
          ))}
        </div>
      )}

      {category.chips && (
        <div className="d-flex flex-wrap gap-2">
          {category.chips.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default SkillCard;
