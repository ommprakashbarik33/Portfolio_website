function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <p>© {new Date().getFullYear()} Omm Prakash Barik. Built for internship and software engineering opportunities.</p>
        <div className="footer-links">
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#contact">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
