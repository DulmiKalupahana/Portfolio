import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import CircuitBackground from "./components/CircuitBackground";

export default function App() {
  return (
    <div className="bg-[#070B14] min-h-screen text-[#F8FAFC] relative selection:bg-[#3E7BFA] selection:text-[#070B14] overflow-x-hidden">
      {/* Single global background — do NOT render this inside individual sections */}
      <CircuitBackground />

      {/* Content sits above the background via z-10 */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}