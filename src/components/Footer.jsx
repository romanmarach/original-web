function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <p className="foot__meta">Roman Marach</p>
        <nav className="foot__links" aria-label="Footer">
          <a href="mailto:romanmarach@ymail.com">Email</a>
          <a
            href="https://github.com/romanmarach"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/roman1191/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="/resume/Full_Stack_Dev_Roman_Marach.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
