const projects = [
  {
    title: "CyberGuard AI",
    description:
      "Cybersecurity platform that analyzes URLs, detects suspicious links and maintains scan history with authentication support.",
    tech: "React • Node.js • MongoDB",
    link: "https://cyber-guard-ai-five.vercel.app/",
    button: "Live Demo",
  },
  {
    title: "CuraPath",
    description:
      "Healthcare treatment planning platform designed to assist users with medical guidance and personalized recommendations.",
    tech: "React • Healthcare Solution",
    link: "https://github.com/Prerana-Raikar/CuraPath",
    button: "View Project",
  },
  {
    title: "Enermax Solutions",
    description:
      "Professional solar energy solutions website developed for a client with a modern responsive design.",
    tech: "HTML • CSS • JavaScript",
    link: "https://euphonious-phoenix-ad1448.netlify.app",
    button: "Visit Website",
  },
  {
    title: "FinWise",
    description:
      "UI/UX design focused on personal finance management, expense tracking and financial planning.",
    tech: "Figma",
    link: "https://www.figma.com/design/X0BqFJLGlWdQ6WnEeR3AvU/My-Task-FinWise-?node-id=0-1",
    button: "View Design",
  },
  {
    title: "Porsche UI Concept",
    description:
      "Premium landing page concept showcasing Porsche models with a luxury design approach.",
    tech: "Figma",
    link: "https://www.figma.com/design/uIApRH2s0mk0UMT8W9zPgm/Porsche?node-id=0-1",
    button: "View Design",
  },
  {
    title: "Gravys",
    description:
      "Restaurant menu interface concept presenting different categories of gravies through a clean UI.",
    tech: "Figma",
    link: "https://www.figma.com/design/1X11veTwE6o2TAeJ65jJbJ/Gravys?node-id=2-12",
    button: "View Design",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">
        <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              {project.button}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;