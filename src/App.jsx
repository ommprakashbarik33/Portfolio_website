import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Hackathons from './components/Hackathons.jsx';
import Certifications from './components/Certifications.jsx';
import CareerGoals from './components/CareerGoals.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const sections = [
  'home',
  'go-live',
  'about',
  'skills',
  'education',
  'experience',
  'projects',
  'hackathons',
  'certifications',
  'goals',
  'resume',
  'contact',
];

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="app-shell">
      <Navbar sections={sections} darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <section id="go-live" className="section container">
          <div className="go-live-card shadow-glow">
            <div className="section-header">
              <p className="eyebrow">Go Live</p>
              <h2>My portfolio is now live and ready for opportunities</h2>
            </div>
            <p className="go-live-text">
              This portfolio brings together my academic background, internship exposure, technical strengths, and project work in a concise, professional format for recruiters and collaborators.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">Explore Projects</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
        </section>
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Hackathons />
        <Certifications />
        <CareerGoals />
        <section id="resume" className="section container">
          <div className="section-header">
            <p className="eyebrow">Resume</p>
            <h2>Resume</h2>
          </div>
          <div className="resume-card">
            <p>
              Download a clean resume for internship and software engineering applications. Replace the resume file in{' '}
              <code>/public/resume/Omm-Prakash-Barik-Resume.pdf</code> when ready.
            </p>
            <a href="/resume/Omm-Prakash-Barik-Resume.pdf" className="btn btn-primary" download>
              Download Resume
            </a>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
