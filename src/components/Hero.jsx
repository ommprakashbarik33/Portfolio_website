function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="subtitle">Computer Science Student</p>
          <h1>Omm Prakash Barik</h1>
          <p className="lead">
            Aspiring Software Engineer with a focus on building strong backend skills and a future direction in Java Backend Development.
          </p>
          <div className="hero-actions">
            <a href="#go-live" className="btn btn-primary">See Go Live</a>
            <a href="#projects" className="btn btn-secondary">View My Projects</a>
            <a href="/resume/Omm-Prakash-Barik-Resume.pdf" className="btn btn-secondary" download>Download Resume</a>
          </div>
        </div>
        <div className="hero-card shadow-glow">
          <h3>Professional Snapshot</h3>
          <p>
            Seeking internship and early-career opportunities in software engineering with a long-term goal of specializing in Java backend development.
          </p>
          <div className="project-footer">
            <span className="badge">Core Java Internship</span>
            <span className="badge">Hackathon Participant</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
