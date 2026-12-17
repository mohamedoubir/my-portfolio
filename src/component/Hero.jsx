import profile from "../assets/profile.jpeg";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="subtitle">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hello, I'm <span>Mohamed Oubir</span>
        </h1>

        <h2>Full Stack Developer Student</h2>

        <p className="hero-description">
          I'm a Digital Development student passionate
          about building modern web applications using
          React, JavaScript, PHP and MySQL.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="gold-btn">
            View My Projects
          </a>

          <a href="#contact" className="outline-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="profile-circle"><img src={profile} alt="MO" /></div>
        <p>DEVELOPMENT DIGITAL</p>
        <h3>Building Ideas Into Reality.</h3>
        <span>React · PHP · MySQL</span>
      </div>
    </section>
  );
}

export default Hero;
