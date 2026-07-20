import { useState, useEffect } from "react";
import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
// CircuitBackground is rendered once, globally, in App.jsx — not imported here.

function Hero() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Boot-sequence style intro line instead of a plain "HELLO, I'M" typewriter.
  const bootLine = "> initializing engineer.session()";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= bootLine.length) {
        setDisplayedText(bootLine.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, []);

  const tags = ["MERN", "Docker", "Kubernetes", "RabbitMQ"];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-transparent pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          transition={{ staggerChildren: 0.2 }}
          className="order-2 md:order-1 flex flex-col items-start text-left"
        >
          {/* boot line */}
          <motion.h2
            variants={fadeInUp}
            className="text-[#3E7BFA]/80 text-sm md:text-base font-mono tracking-wide mb-5 min-h-[1.5em]"
          >
            {displayedText}
            <span className="inline-block w-[7px] h-[1em] bg-[#3E7BFA]/70 ml-1 align-middle animate-pulse" />
          </motion.h2>

          {/* NAME */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.8, delay: 0.6, ease: "easeOut" },
              },
            }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold text-white mb-3 leading-[0.95] tracking-tight"
          >
            Dulmi
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-slate-400 text-base md:text-lg mb-6 max-w-md leading-relaxed"
          >
            Software Engineering undergraduate building full-stack systems —
            from React interfaces down to the message queues that connect them.
          </motion.p>

          {/* stack tags — small nodes echoing the circuit background */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mt-2 mb-10">
            {tags.map((t) => (
              <span
                key={t}
                className="px-4 py-2 text-[11px] font-mono tracking-wide text-[#3E7BFA] border border-[#3E7BFA]/30 bg-[#3E7BFA]/[0.06] rounded-full whitespace-nowrap leading-none"
              >
                {t}
              </span>
            ))}
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-start mb-8 w-full"
          >
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex-1 sm:flex-none px-4 sm:px-8 py-3 bg-[#3E7BFA] text-white text-[13px] sm:text-base font-semibold rounded-md hover:bg-[#6B9BFF] transition-all cursor-pointer shadow-[0_0_25px_-5px_rgba(62,123,250,0.5)] hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              View Projects
            </button>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex-1 sm:flex-none px-4 sm:px-8 py-3 border border-[#3E7BFA]/50 text-white text-[13px] sm:text-base font-semibold rounded-md hover:bg-[#3E7BFA]/10 hover:border-[#3E7BFA] transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            >
              Contact Me
            </button>
          </motion.div>

          {/* SOCIAL ICONS */}
          <motion.div variants={fadeInUp} className="flex gap-4">
            <a
              href="https://github.com/DulmiKalupahana"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#3E7BFA] transition-all text-3xl hover:-translate-y-1"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/dulmi-kalupahana"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#3E7BFA] transition-all text-3xl hover:-translate-y-1"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=dulmikalupahana@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#3E7BFA] transition-all text-3xl hover:-translate-y-1"
            >
              <FaEnvelope />
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT — photo as a "core node" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center md:justify-end order-1 md:order-2 relative"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px]">
            {/* outer ring, offset — reads as a node housing rather than a plain avatar frame */}
            <div className="absolute inset-0 rounded-3xl border border-[#3E7BFA]/25 rotate-3" />
            <div className="absolute inset-0 rounded-3xl border border-[#3E7BFA]/10 -rotate-3" />

            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-[#3E7BFA]/40 shadow-[0_0_60px_-15px_rgba(62,123,250,0.35)]">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={profile}
                alt="Dulmi"
                className="w-full h-full object-cover"
              />
            </div>

            {/* status chip */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#070B14] border border-[#3E7BFA]/40 rounded-full font-mono text-[11px] text-[#3E7BFA] whitespace-nowrap shadow-lg">
              status: open_to_internships
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;