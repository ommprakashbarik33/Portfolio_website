function Contact() {
  return (
    <section id="contact" className="section container">
      <div className="section-header">
        <p className="eyebrow">Contact</p>
        <h2>Contact</h2>
      </div>
      <div className="contact-card shadow-glow">
        <p>
          I am open to internship and entry-level software engineering opportunities. Please reach out using email or the contact details below.
        </p>
        <div className="contact-list">
          <div>
            <h3>Email</h3>
            <p>ommprakashbarik265@gmail.com</p>
          </div>
          <div>
            <h3>GitHub</h3>
            <p>github.com/ommprakashbarik33</p>
          </div>
          <div>
            <h3>LinkedIn</h3>
            <p>linkedin.com/in/ommprakashbarik33</p>
          </div>
        </div>
        <div className="contact-actions">
          <a href="mailto:ommprakashbarik265@gmail.com" className="btn btn-primary">Send Email</a>
          <a href="https://github.com/ommprakashbarik33" className="btn btn-secondary" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://acesse.one/bxri66t" className="btn btn-secondary" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
