
import { motion } from "framer-motion";
import { ArrowUpRight, Activity, Cpu } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "FitLife",
    category: "HEALTH TECH · WEB DEVELOPMENT",
    description:
      "Una plataforma que integra entrenamiento, nutrición e inteligencia artificial para crear una experiencia de bienestar personalizada.",
    tags: ["React", "Node.js", "MySQL", "AI"],
    icon: Activity,
    className: "fitlife-project",
    link: "https://github.com/NicolasDelValle1/FitLife"
  },
  {
    number: "02",
    name: "NICOX",
    category: "ARTIFICIAL INTELLIGENCE · DESKTOP",
    description:
      "Un asistente personal inteligente para escritorio, diseñado para combinar interacción por voz, texto e inteligencia artificial.",
    tags: ["Electron", "JavaScript", "Node.js", "AI"],
    icon: Cpu,
    className: "nicox-project",
    link: null
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <motion.div
        className="section-heading projects-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-index">02 / SELECTED WORKS</span>
        <h2>
          IDEAS INTO
          <br />
          <span>REALITY.</span>
        </h2>
        <p>
          A selection of ideas, experiments and digital products
          built with curiosity and purpose.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              className={`project-card ${project.className}`}
              key={project.name}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
            >
              <div className="project-visual">
                <div className="project-visual-glow" />
                <div className="project-orbit orbit-one" />
                <div className="project-orbit orbit-two" />

                <div className="project-symbol">
                  <Icon size={65} strokeWidth={1.2} />
                </div>

                <span className="project-visual-label">
                  {project.name.toUpperCase()} / 2026
                </span>
              </div>

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.number} — {project.category}</span>
                  <span className="project-status">
                    PERSONAL PROJECT
                  </span>
                </div>

                <div className="project-title-row">
                  <h3>{project.name}</h3>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      aria-label={`Explore ${project.name}`}
                    >
                      <ArrowUpRight size={22} />
                    </a>
                  ) : (
                    <span className="project-link project-coming">
                      <ArrowUpRight size={22} />
                    </span>
                  )}
                </div>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
