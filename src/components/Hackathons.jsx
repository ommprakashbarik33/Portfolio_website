function Hackathons() {
  const hackathons = [
    {
      title: 'Hackathon Participation',
      date: '2024',
      organizer: 'Hackathon Event',
      project: 'Problem-solving and innovation challenge',
      image: '/hackathon-certificate.jpg'
    }
  ];

  return (
    <section id="hackathons" className="section container">
      <div className="section-header">
        <p className="eyebrow">Hackathons</p>
        <h2>Hackathon Participation</h2>
      </div>
      <div className="cards-grid">
        {hackathons.map((item) => (
          <div key={item.title} className="certificate-card shadow-glow">
            <span className="badge">Certificate</span>
            <h3>{item.title}</h3>
            <p><strong>Date:</strong> {item.date}</p>
            <p><strong>Organizer:</strong> {item.organizer}</p>
            <p><strong>Project:</strong> {item.project}</p>
            <div className="certificate-preview">
              <img src={item.image} alt="Hackathon certificate" className="certificate-image" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hackathons;
