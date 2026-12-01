
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  Terminal,
  Cpu,
  Layers,
  GitBranch,
  Palette
} from "lucide-react";

const technologies = [
  { name: "HTML5", category: "FRONTEND", icon: Globe, level: "Core" },
  { name: "CSS3", category: "FRONTEND", icon: Palette, level: "Core" },
  { name: "JavaScript", category: "LANGUAGE", icon: Code2, level: "Core" },
  { name: "React", category: "FRONTEND", icon: Layers, level: "Working knowledge" },
  { name: "Node.js", category: "BACKEND", icon: Terminal, level: "Working knowledge" },
  { name: "MySQL", category: "DATABASE", icon: Database, level: "Working knowledge" },
  { name: "Git / GitHub", category: "TOOLS", icon: GitBranch, level: "Working knowledge" },
  { name: "Artificial Intelligence", category: "EXPLORATION", icon: Cpu, level: "Applied projects" }
];

export default function Technologies() {
  return (
    <section className="tech-section" id="technologies">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-index">03 / TECHNOLOGIES</span>
        <h2>
          MY DIGITAL
          <br />
          <span>TOOLKIT.</span>
        </h2>
        <p className="tech-description">
          The technologies and tools I use to transform ideas into
          functional digital experiences.
        </p>
      </motion.div>

      <div className="tech-grid">
        {technologies.map((tech, index) => {
          const Icon = tech.icon;

          return (
            <motion.div
              className="tech-card"
              key={tech.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="tech-icon">
                <Icon size={27} strokeWidth={1.5} />
              </div>

              <span className="tech-category">{tech.category}</span>
              <h3>{tech.name}</h3>
              <span className="tech-level">{tech.level}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
