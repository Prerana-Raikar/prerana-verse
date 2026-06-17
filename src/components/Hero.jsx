function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          Software Engineer | Web Developer
        </span>

        <h1>
          Hi, I'm <span>Prerana Raikar</span>
        </h1>

        <p>
          Passionate about building responsive web applications,
          creating intuitive user experiences and solving
          real-world problems through technology.
        </p>

        <div className="hero-buttons">

          <a
            href="https://drive.google.com/file/d/1vbeT2LyBHW8pwiJlO4JRDbVGkdIUpqa9/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            View Resume
          </a>

          <a
            href="#projects"
            className="secondary-btn"
          >
            View Projects
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;