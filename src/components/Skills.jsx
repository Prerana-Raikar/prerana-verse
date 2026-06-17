function Skills() {

  const skills = [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "HTML",
    "CSS",
    "Bootstrap",
    "SQL",
    "MongoDB",
    "Networking",
    "Cybersecurity",
    "Git & GitHub"
  ];

  return (
    <section id="skills">

      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>

      <div className="skills-grid">

        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;