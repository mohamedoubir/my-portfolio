
const projects = [
  {
    title: "Association Culturelle – Tanger",
    category: "Full Stack Web Application",
    description: "Application web de gestion d'une association culturelle permettant de gérer les événements, les catégories, les participants et les inscriptions.",
    technologies: ["PHP", "MySQL", "PDO", "MVC", "HTML", "CSS"],
    github: "https://github.com/mohamedoubir/gestion-association-culturelle-tanger",
    demo: "https://association-tanger.freepage.cc",
  },
  {
    title: "AURORA",
    category: "Simple Registration Page",
    description:
      "A modern and responsive website built with HTML and CSS, featuring an elegant design and a clean user interface.",
    technologies: ["HTML", "CSS"],
    github: "https://github.com/mohamedoubir/aurora",
    demo: "https://aurora-smoky-eight.vercel.app/",
  },
  {
    title: "VOYAGE PREMUM",
    category: "Simple voyage  site ",
    description:
      "A modern and responsive website built with HTML AND CSS, featuring an elegant design and a clean user interface.",
    technologies: ["HTML", "CSS"],
    github: "https://github.com/mohamedoubir/voyage",
    demo: "https://voyage-ob.vercel.app/",
  },
  {
    title: "FACTURATION",
    category: "Simple FACTURATION page ",
    description:
      "A modern and responsive website built with HTML,CSS and JS, featuring an elegant design and a clean user interface.",
    technologies: ["HTML", "CSS", "JS"],
    github: "https://github.com/mohamedoubir/facturation",
    demo: "https://facturation-o.vercel.app/",
  },
  {
    title: "TRAJETS",
    category: "Simple TRAVEL page ",
    description:
      "A modern and responsive website built with HTML,CSS and JS, featuring an elegant design and a clean user interface.",
    technologies: ["HTML", "CSS", "JS"],
    github: "https://github.com/mohamedoubir/trajet",
    demo: "https://trajet-o.vercel.app/",
  }
];

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-label">MY RECENT WORK</p>

      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={index}>
            <span className="project-number">
              0{index + 1}
            </span>

            <h3>{project.title}</h3>

            <p className="project-category">
              {project.category}
            </p>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies?.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
