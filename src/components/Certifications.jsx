function Certifications() {
  const certificates = [
    {
      title: 'Core Java Course Certificate',
      organization: 'Core Java Training',
      date: '2024',
      file: '/corejava-certificate.jpg',
      image: '/corejava-certificate.jpg',
    },
    {
      title: 'Internship Certificate',
      organization: 'CTTC',
      date: '2024',
      file: '/internship-certificate.jpg',
      image: '/internship-certificate.jpg',
    },
    {
      title: 'Certificate',
      organization: 'Achievement',
      date: '2024',
      file: '/certificate-1.jpg',
      image: '/certificate-1.jpg',
    },
    {
      title: 'Certificate',
      organization: 'Achievement',
      date: '2024',
      file: '/certificate-2.jpg',
      image: '/certificate-2.jpg',
    },
  ];

  return (
    <section id="certifications" className="section container">
      <div className="section-header">
        <p className="eyebrow">Certifications</p>
        <h2>Certifications</h2>
      </div>
      <div className="cards-grid">
        {certificates.map((certificate) => (
          <div key={`${certificate.title}-${certificate.organization}`} className="certificate-card shadow-glow">
            <span className="badge">Certificate</span>
            <h3>{certificate.title}</h3>
            <p><strong>Organization:</strong> {certificate.organization}</p>
            <p><strong>Date:</strong> {certificate.date}</p>
            <div className="certificate-preview">
              <img src={certificate.image} alt={certificate.title} className="certificate-image" />
            </div>
            <div className="certificate-footer">
              <a href={certificate.file} className="btn btn-primary" target="_blank" rel="noreferrer">
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
