
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "PHP",
  "MySQL",
  "SQL",
  "Bootstrap",
  "Git & GitHub"
];

function Skills() {
  return (
    <section className="section skills" id="skills">
      <p className="section-label">WHAT I WORK WITH</p>

      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span>✦</span>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
