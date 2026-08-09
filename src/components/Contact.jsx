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
            <p>[your-email@example.com]</p>
          </div>
          <div>
            <h3>GitHub</h3>
            <p>[github.com/your-username]</p>
          </div>
          <div>
            <h3>LinkedIn</h3>
            <p>[linkedin.com/in/your-profile]</p>
          </div>
        </div>
        <a href="mailto:your-email@example.com" className="btn btn-primary">Send Email</a>
      </div>
    </section>
  );
}

export default Contact;
