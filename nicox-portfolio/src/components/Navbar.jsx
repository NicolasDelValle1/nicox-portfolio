
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="nav-logo">
        NICOX<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#projects">WORK</a>
        <a href="#technologies">STACK</a>
        <a href="#journey">JOURNEY</a>
      </div>

      <a href="#contact" className="nav-availability">
        <span className="status-dot" />
        LET'S TALK
        <ArrowUpRight size={15} />
      </a>
    </nav>
  );
}
