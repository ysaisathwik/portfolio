import React from 'react';
import SkillCard from './SkillCard';
import skillCategories from './skill';

function Skills() {
  return (
    <section id="skills" className="my-5 fade-up">
      <h3>Skills</h3>
      <div className="row gy-4">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="col-lg-6">
            <SkillCard category={cat} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
