
function Contact() {
  return (
    <section className="section contact" id="contact">
      <p className="section-label">LET'S CONNECT</p>

      <h2 className="section-title">
        Let's Work <span>Together</span>
      </h2>

      <p>
        I'm currently looking for an internship
        opportunity in Web Development.
      </p>
      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/mohamedoubir10/"
          target="_blank"
          rel="noreferrer"
          className="gold-btn"
        >
          Contact Me on LinkedIn
        </a>
        <a href="mailto:mohamedoubir10@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="gold-btn">
          Contact Me on Email
        </a>
        <a href="tel:+212611866034"
          target="_blank"
          rel="noreferrer"
          className="gold-btn">
          Contact Me on WhatsApp
        </a>
      </div>
    </section>
  );
}

export default Contact;
