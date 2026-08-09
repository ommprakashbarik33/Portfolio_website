function Projects() {
  const projectPlaceholders = [
    {
      title: 'Portfolio Website',
      description: 'A modern React portfolio that showcases my education, project work, certifications, and contact details with a polished, responsive design.',
      technologies: ['React', 'Vite', 'CSS'],
    },
    {
      title: 'Software Engineering Focus',
      description: 'A personal profile site crafted to highlight backend-oriented growth, internship readiness, and ongoing technical learning.',
      technologies: ['Frontend', 'Accessibility', 'UI Design'],
    },
    {
      title: 'Career Showcase',
      description: 'A live-ready presentation of my academic journey, experience, and future goals designed for recruiters and collaborators.',
      technologies: ['Portfolio', 'Networking', 'Career Growth'],
    },
  ];

  return (
    <section id="projects" className="section container">
      <div className="section-header">
        <p className="eyebrow">Projects</p>
        <h2>Projects</h2>
      </div>
      <div className="cards-grid">
        {projectPlaceholders.map((project, index) => (
          <div key={index} className="project-card shadow-glow">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="badge">Technologies</div>
            <p>{project.technologies.join(' • ')}</p>
            <div className="project-footer">
              <a href="#go-live" className="btn btn-primary">Go Live</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
