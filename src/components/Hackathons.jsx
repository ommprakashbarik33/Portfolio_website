function Hackathons() {
  return (
    <section id="hackathons" className="section container">
      <div className="section-header">
        <p className="eyebrow">Hackathons</p>
        <h2>Hackathon Participation</h2>
      </div>
      <div className="cards-grid">
        {[1, 2].map((item) => (
          <div key={item} className="certificate-card shadow-glow">
            <span className="badge">Hackathon {item}</span>
            <h3>Hackathon Name Placeholder</h3>
            <p>Date: [Date Placeholder]</p>
            <p>Organizer: [Organizer Placeholder]</p>
            <p>Project: [Project or theme placeholder]</p>
            <a href="#" className="btn btn-secondary">Update Details</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hackathons;
