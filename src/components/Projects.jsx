function Projects() {
  const projectPlaceholders = [
    {
      title: 'Professional Portfolio Website',
      description: 'A responsive personal portfolio designed to present my academic journey, technical skills, work experience, certifications, and professional profile in a recruiter-friendly format.',
      technologies: ['React', 'Vite', 'Responsive UI'],
    },
    {
      title: 'Software Engineering Profile',
      description: 'A clean, career-focused web presence showcasing my backend learning path, internship readiness, and long-term goal of becoming a Java software engineer.',
      technologies: ['Frontend', 'UX Design', 'Career Branding'],
    },
    {
      title: 'Career Showcase Platform',
      description: 'A live portfolio experience built to communicate my strengths, achievements, and career direction clearly to recruiters, hiring teams, and collaborators.',
      technologies: ['Portfolio', 'Networking', 'Professional Growth'],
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
            <div className="project-header">
              <span className="badge">Featured Work</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
            <div className="project-footer">
              <a href="#go-live" className="btn btn-primary">View Portfolio</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
