
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Technologies from "./sections/Technologies";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";

import "./styles/global.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Technologies />
        <Journey />
        <Contact />
      </main>
    </>
  );
}

export default App;
