import { useState } from 'react';

function Hero() {
  const [imageError, setImageError] = useState(false);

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

        <div className="profile-panel">
          <div className="profile-frame">
            {!imageError ? (
              <img
                src="/profile-photo.jpg"
                alt="Omm Prakash Barik"
                className="profile-image"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="profile-fallback">Add Your Photo</div>
            )}
          </div>
          <div className="profile-badges">
            <span className="badge">Java Developer in Training</span>
            <span className="badge">B.Tech CS Student</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
