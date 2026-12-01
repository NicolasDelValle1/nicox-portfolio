
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Lightbulb,
  Rocket
} from "lucide-react";

const skills = [
  { icon: Code2, title: "Development", text: "Construcción de aplicaciones y experiencias web." },
  { icon: BrainCircuit, title: "Artificial Intelligence", text: "Integración de IA y automatización." },
  { icon: Lightbulb, title: "Creative Thinking", text: "Ideas convertidas en soluciones digitales." },
  { icon: Rocket, title: "Innovation", text: "Exploración constante de nuevas tecnologías." }
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-index">01 / ABOUT ME</span>
        <h2>
          MORE THAN
          <br />
          <span>JUST CODE.</span>
        </h2>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="about-intro"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-symbol">N.</span>
          <h3>Hi, I'm Nicolás.</h3>

          <p>
            Soy estudiante de Ingeniería de Software y desarrollador
            apasionado por crear soluciones que conecten tecnología,
            creatividad e innovación.
          </p>

          <p>
            Me interesa especialmente el desarrollo web, la inteligencia
            artificial y la automatización. Disfruto transformar ideas
            complejas en experiencias digitales funcionales.
          </p>

          <div className="about-location">
            <span className="status-dot" />
            COLOMBIA · SOFTWARE ENGINEERING
          </div>
        </motion.div>

        <div className="about-skills">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                className="skill-item"
                key={skill.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="skill-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <h4>{skill.title}</h4>
                  <p>{skill.text}</p>
                </div>

                <span className="skill-number">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
