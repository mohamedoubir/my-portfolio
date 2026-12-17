
function About() {
  return (
    <section className="section" id="about">
      <p className="section-label">GET TO KNOW ME</p>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-content">
        <div>
          <h3>Passionate about Web Development</h3>

          <p>
            I'm a Digital Development student specializing
            in Web Full Stack development.

            I enjoy learning new technologies, solving
            problems and creating useful web applications.
            My goal is to improve my technical skills
            through practical projects and professional
            experience.
          </p>
        </div>

        <div className="about-info">
          <p><strong>Field:</strong> Web Development</p>
          <p><strong>Speciality:</strong> Full Stack</p>
          <p><strong>Location:</strong> Marrakech, Morocco</p>
          <p><strong>Status:</strong> Currently Looking for an Internship</p>
        </div>
      </div>
    </section>
  );
}

export default About;
