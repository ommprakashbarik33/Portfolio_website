function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <p>© {new Date().getFullYear()} Omm Prakash Barik. Built for internship and software engineering opportunities.</p>
        <div className="footer-links">
          <a href="https://github.com/ommprakashbarik33" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://acesse.one/bxri66t" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:ommprakashbarik265@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
