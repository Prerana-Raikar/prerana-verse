function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Prerana<span>.</span>
      </div>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#certifications">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a
        className="resume-btn"
        href="https://drive.google.com/file/d/1vbeT2LyBHW8pwiJlO4JRDbVGkdIUpqa9/view?usp=drivesdk"
        target="_blank"
        rel="noreferrer"
      >
        Resume
      </a>
    </nav>
  );
}

export default Navbar;