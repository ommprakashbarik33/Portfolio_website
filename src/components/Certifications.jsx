function Certifications() {
  const certificates = [
    {
      title: 'Core Java Course Certificate',
      organization: '[Issuing Organization]',
      date: '[Date Placeholder]',
      file: '/certificates/core-java-course.pdf',
    },
    {
      title: 'Core Java Internship Certificate',
      organization: 'CTTC',
      date: '[Date Placeholder]',
      file: '/certificates/core-java-internship.pdf',
    },
    {
      title: 'HTML & CSS Certificate',
      organization: '[Issuing Organization]',
      date: '[Date Placeholder]',
      file: '/certificates/html-css-certificate.pdf',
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
          <div key={certificate.title} className="certificate-card shadow-glow">
            <span className="badge">Certificate</span>
            <h3>{certificate.title}</h3>
            <p><strong>Organization:</strong> {certificate.organization}</p>
            <p><strong>Date:</strong> {certificate.date}</p>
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
