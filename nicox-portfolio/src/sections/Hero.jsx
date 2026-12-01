
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Orb from "../components/Orb";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />

      <div className="hero-content">
        <div className="hero-label">
          <span className="status-dot" />
          SOFTWARE DEVELOPER & CREATIVE TECHNOLOGIST
        </div>

        <h1>
          CREATING
          <br />
          <span>DIGITAL</span>
          <br />
          EXPERIENCES<span className="accent">.</span>
        </h1>

        <p className="hero-description">
          Soy Nicolás Del Valle. Desarrollo experiencias digitales
          combinando tecnología, creatividad e inteligencia artificial.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            EXPLORE MY WORK <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="secondary-button">
            MORE ABOUT ME
          </a>
        </div>
      </div>

      <Orb />

      <div className="hero-footer">
        <span>BASED IN COLOMBIA</span>
        <span>DESIGNING THE DIGITAL FUTURE</span>
        <a href="#about">
          SCROLL TO EXPLORE <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
