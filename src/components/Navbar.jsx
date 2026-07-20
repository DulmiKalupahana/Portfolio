import { useState, useEffect } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const navLinks = ["Home", "About", "Projects", "Contact"];
  // the hero section's actual id is "hero", everything else matches its lowercase label
  const toSectionId = (label) => (label === "Home" ? "hero" : label.toLowerCase());

  const scrollTo = (id) => {
    setOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 300);
  };

  // active section tracking
  useEffect(() => {
    const sectionIds = ["hero", "about", "projects", "contact"];
    const observerOptions = { root: null, rootMargin: "-30% 0px -60% 0px", threshold: 0 };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // subtle border/blur once the page is scrolled past the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 h-20 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#070B14]/85 backdrop-blur-md border-b border-[#3E7BFA]/15"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 h-full flex items-center justify-between">
        {/* Logo — reads like a terminal prompt / package name */}
        <h1
          onClick={() => scrollTo("hero")}
          className="font-mono text-lg font-medium text-white cursor-pointer z-50 tracking-tight"
        >
          <span className="text-[#3E7BFA]">~/</span>dulmi
          <span className="text-[#3E7BFA] animate-pulse">_</span>
        </h1>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 text-[13px] font-mono tracking-wide">
          {navLinks.map((item) => {
            const id = toSectionId(item);
            const isActive = activeSection === id;
            return (
              <li
                key={item}
                onClick={() => scrollTo(id)}
                className={`relative inline-flex items-baseline gap-1 whitespace-nowrap cursor-pointer transition-colors duration-300 pb-1 ${
                  isActive ? "text-[#3E7BFA]" : "text-slate-400 hover:text-white"
                }`}
              >
                <span className={`transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0"}`}>
                  $
                </span>
                <span>{item.toLowerCase()}</span>
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-[#3E7BFA]" />
                )}
              </li>
            );
          })}
        </ul>

        {/* CTA button — desktop only */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("contact");
          }}
          className="hidden md:inline-block px-5 py-2 text-[13px] font-mono border border-[#3E7BFA]/40 text-[#3E7BFA] rounded-full hover:bg-[#3E7BFA]/10 hover:border-[#3E7BFA] transition-all"
        >
          let's talk
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white z-50 p-2 font-mono text-sm"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "close()" : "menu()"}
        </button>

        {/* Mobile menu */}
        <div
          className={`fixed inset-0 bg-[#070B14] flex flex-col items-center justify-center gap-10 transition-transform duration-500 md:hidden ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navLinks.map((item) => {
            const id = toSectionId(item);
            const isActive = activeSection === id;
            return (
              <span
                key={item}
                onClick={() => scrollTo(id)}
                className={`inline-flex items-baseline gap-1 font-mono text-xl tracking-wide cursor-pointer transition-colors ${
                  isActive ? "text-[#3E7BFA]" : "text-slate-300"
                }`}
              >
                <span className={`transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0"}`}>
                  $
                </span>
                <span>{item.toLowerCase()}</span>
              </span>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;