function Certifications() {
  const certificates = [
    {
      name: "Programming in Java",
      issuer: "NPTEL",
      link: "https://drive.google.com/file/d/1YmC7K19LI6TkQ42fqzIYvKjahlLMTkLb/view",
    },
    {
      name: "Networking Basics",
      issuer: "Cisco",
      link: "https://drive.google.com/file/d/13MiMiU7axwDVccWpUzMGSyvJbgi_WkpP/view",
    },
    {
      name: "Junior Software Developer Internship",
      issuer: "PAT Technologies",
      link: "https://drive.google.com/file/d/1CGjXnNkyhuq2dzbyqYnV81GUzNnPdqG-/view",
    },
  ];

  return (
    <section id="certifications">
      <h2 className="section-title">
        Certifications <span>& Achievements</span>
      </h2>

      <div className="cert-grid">
        {certificates.map((cert) => (
          <div className="cert-card" key={cert.name}>
            <h3>{cert.name}</h3>

            <p>{cert.issuer}</p>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;