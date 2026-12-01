
import { motion } from "framer-motion";
import { GraduationCap, Code2, Rocket, BrainCircuit } from "lucide-react";

const milestones = [
  {
    year: "2024",
    title: "The Beginning",
    description:
      "Inicio mi camino en Ingeniería de Software y descubro el mundo del desarrollo y la programación.",
    icon: GraduationCap
  },
  {
    year: "2025",
    title: "Building Foundations",
    description:
      "Fortalezco mis conocimientos en desarrollo web, programación y bases de datos mediante proyectos académicos y personales.",
    icon: Code2
  },
  {
    year: "2026",
    title: "Creating Real Projects",
    description:
      "Desarrollo proyectos como FitLife y comienzo a construir NICOX, explorando nuevas formas de integrar tecnología e inteligencia artificial.",
    icon: Rocket
  },
  {
    year: "NOW",
    title: "Beyond Development",
    description:
      "Continúo aprendiendo, experimentando con IA y construyendo experiencias digitales que convierten ideas en soluciones.",
    icon: BrainCircuit
  }
];

export default function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="section-heading">
        <span className="section-index">04 / MY JOURNEY</span>
        <h2>
          EVERY STEP
          <br />
          <span>MATTERS.</span>
        </h2>
      </div>

      <div className="timeline">
        {milestones.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="timeline-item"
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="timeline-marker">
                <Icon size={20} />
              </div>

              <div className="timeline-content">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
