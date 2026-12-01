
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Sparkles
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-index">
          05 / GET IN TOUCH
        </span>

        <Sparkles className="contact-sparkle" size={30} />

        <h2>
          HAVE AN IDEA?
          <br />
          <span>LET'S BUILD IT.</span>
        </h2>

        <p>
          Always interested in exploring new ideas, collaborating
          on interesting projects and creating something meaningful
          through technology.
        </p>

        <div className="contact-actions">
          <a
            href="mailto:nicolasdelvalle2006@gmail.com"
            className="contact-main-button"
          >
            LET'S TALK
            <ArrowUpRight size={19} />
          </a>

          <a
            href="https://github.com/NicolasDelValle1"
            target="_blank"
            rel="noreferrer"
            className="contact-github"
          >
            <Code2 size={19} />
            GITHUB
          </a>
        </div>
      </motion.div>

      <div className="contact-decoration">
        <div className="contact-circle circle-one" />
        <div className="contact-circle circle-two" />
        <div className="contact-circle circle-three" />
      </div>

      <footer className="portfolio-footer">
        <a href="#" className="footer-logo">
          NICOX<span>.</span>
        </a>

        <span>DESIGNED & DEVELOPED WITH PURPOSE.</span>

        <span>© 2026 NICOX. ALL RIGHTS RESERVED.</span>
      </footer>
    </section>
  );
}
