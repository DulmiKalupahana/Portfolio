import { ExternalLink, Github, Layers } from "lucide-react";
import { motion } from "framer-motion";

import medicineImg from "../assets/medicine.png";
import shopImg from "../assets/petShop.png";
import habitImg from "../assets/habit.png";
import routeImg from "../assets/RouteX.png";
import farmImg from "../assets/Farm.png";
import medizenImg from "../assets/medizen.png";

function Projects() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const projects = [
    {
      id: 1,
      title: "RouteX – Smart Last-Mile Delivery System",
      desc: "Real-time tracking, route optimization, JWT auth, Google OAuth2.0, role-based access control.",
      tech: ["React", "Node", "Express", "MongoDB", "JWT", "Tailwind"],
      image: routeImg,
      github: "https://github.com/SavinduS/RouteX.git",
      live: "https://routex-app.vercel.app",
    },
    {
      id: 2,
      title: "MediZen – Digital Healthcare Platform",
      desc: "Telehealth platform with AI symptom checker, video calls, payments, notifications system.",
      tech: ["React", "Node", "MongoDB", "Express", "Docker", "Kubernetes"],
      image: medizenImg,
      github: "https://github.com/SavinduS/MediZen.git",
      live: "#",
    },
    {
      id: 3,
      title: "GreenLeaf - Smart Farm Platform",
      desc: "Farm monitoring system for crops, livestock and employees in real-time.",
      tech: ["React", "Node", "MongoDB", "Express", "Tailwind"],
      image: farmImg,
      github: "https://github.com/SavinduS/Smart-Farm-System.git",
      live: "https://smart-farm-system-deployed-frontend.onrender.com",
    },
    {
      id: 4,
      title: "Online Medicine Ordering System",
      desc: "Pharmaceutical ordering platform with secure checkout system.",
      tech: ["Java", "HTML", "Tailwind", "JavaScript", "MySQL"],
      image: medicineImg,
      github: "https://github.com/DulmiKalupahana/Online-Medicine-Ordering-System.git",
      live: "#",
    },
    {
      id: 5,
      title: "Habit Tracker App",
      desc: "Android app for tracking habits with reminders and progress analytics.",
      tech: ["Kotlin", "XML", "SQLite", "Android"],
      image: habitImg,
      github: "https://github.com/DulmiKalupahana/HabitTracker.git",
      live: "#",
    },
    {
      id: 6,
      title: "Pet Item Shop UI Design",
      desc: "UI/UX design for a modern pet shopping mobile app.",
      tech: ["Figma", "UI/UX", "Mobile App Design"],
      image: shopImg,
      github: "#",
      live: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-28 overflow-hidden scroll-mt-20"
    >
      {/* background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[180px] bg-[#3E7BFA]/5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          transition={{ staggerChildren: 0.2 }}
        >
          {/* Heading */}
          <motion.div variants={fadeInUp} className="mb-2">
            <span className="font-mono text-xs tracking-[0.3em] text-[#3E7BFA]/70">
              ~/featured_projects
            </span>
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="font-display text-5xl font-bold text-white mb-3"
          >
            Featured Work<span className="text-[#3E7BFA]">...</span>
          </motion.h2>

          {/* GRID */}
          <div className="mt-16 grid grid-cols-1 xl:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                className="
                  group relative overflow-hidden rounded-3xl
                  border border-white/10 bg-white/[0.03]
                  backdrop-blur-xl
                  transition-all duration-500
                  hover:border-[#3E7BFA]/40
                  hover:-translate-y-2
                  hover:shadow-[0_0_40px_rgba(62,123,250,0.15)]
                  w-[92%]
                  mx-auto
                  xl:w-[90%]"
              >
                {/* IMAGE */}
                <div className="relative h-52 sm:h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full h-full object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                    "
                  />

                  {/* fallback icon */}
                  {!project.image && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
                      <Layers size={40} />
                      <span className="text-xs mt-2">No Preview</span>
                    </div>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#3E7BFA] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-[15px] leading-7 mb-6 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* TECH */}
                  <div className="flex flex-wrap gap-3 mb-7">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="
                          px-3 py-1.5 text-[11px] font-mono
                          text-[#3E7BFA]
                          border border-[#3E7BFA]/20
                          bg-[#3E7BFA]/[0.06]
                          rounded-full
                        "
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* LINKS */}
                  <div className="flex gap-5">
                    {project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-white hover:text-[#3E7BFA] transition-colors"
                      >
                        <Github size={18} />
                        Code
                      </a>
                    )}

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-white hover:text-[#3E7BFA] transition-colors"
                      >
                        <ExternalLink size={18} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;