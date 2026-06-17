function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">
        Get In <span>Touch</span>
      </h2>

      <div className="contact-card">

        {
        <a href="mailto:preranaraikar17@gmail.com">
          Email📧 preranaraikar17@gmail.com
        </a>/* <a
          href="mailto:preranaraikar17@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          📧 Email
        </a> */}

        <a
          href="https://www.linkedin.com/in/prerana-raikar-5a2bba361"
          target="_blank"
          rel="noreferrer"
        >
          💼 LinkedIn
        </a>

        <a
          href="https://github.com/Prerana-Raikar"
          target="_blank"
          rel="noreferrer"
        >
          💻 GitHub
        </a>

        <a
          href="https://drive.google.com/file/d/1vbeT2LyBHW8pwiJlO4JRDbVGkdIUpqa9/view"
          target="_blank"
          rel="noreferrer"
        >
          📄 Resume
        </a>

      </div>
    </section>
  );
}

export default Contact;