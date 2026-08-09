function Navbar({ sections, darkMode, setDarkMode }) {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="nav-brand">Omm Prakash Barik</div>
        <nav className="nav-links">
          {sections.map((section) => (
            <a key={section} href={`#${section}`}>{section === 'goals' ? 'Career Goals' : section.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</a>
          ))}
          <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)} type="button">
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
