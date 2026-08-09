function Skills() {
  const skills = [
    { title: 'HTML', level: 90, label: 'Completed' },
    { title: 'CSS', level: 88, label: 'Completed' },
    { title: 'JavaScript', level: 82, label: 'Completed' },
    { title: 'Core Java', level: 78, label: 'Completed' },
    { title: 'React.js', level: 55, label: 'Basic' },
    { title: 'Java Backend Development', level: 35, label: 'Career Direction' },
    { title: 'Data Structures & Algorithms', level: 40, label: 'Career Direction' },
    { title: 'Backend Development', level: 40, label: 'Career Direction' },
  ];

  return (
    <section id="skills" className="section container">
      <div className="section-header">
        <p className="eyebrow">Skills</p>
        <h2>Technical Skills</h2>
      </div>
      <div className="cards-grid">
        {skills.map((skill) => (
          <div key={skill.title} className="skill-card shadow-glow">
            <h3>{skill.title}</h3>
            <p>{skill.label}</p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
