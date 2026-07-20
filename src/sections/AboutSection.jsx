import { Download } from "lucide-react";
import myCV from "../assets/CV.pdf";
import { motion } from "framer-motion";

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-grid border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side - Big Heading */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[#38bdf8] mb-4 tracking-widest">// ABOUT_ME</p>
            <h2 className="text-6xl md:text-7xl font-bold text-white leading-tight">
              Engineer.<br />
              Builder.<br />
              Collaborator<span className="text-[#38bdf8]">.</span>
            </h2>
          </motion.div>

          {/* Right Side - Description & Resume */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col space-y-6 text-gray-400 text-lg md:text-xl leading-relaxed mt-10 lg:mt-20"
          >
            <p>
              I'm a dedicated <span className="text-white font-medium">IT undergraduate</span> specializing in 
              <span className="text-white font-medium"> Software Engineering</span> at <span className="text-[#38bdf8] font-semibold">SLIIT</span>. 
              With a strong foundation in programming and problem solving, I've gained hands-on experience 
              shipping <span className="text-white">full-stack web applications</span> and 
              <span className="text-white"> Android mobile applications</span>.
            </p>
            <p>
              I'm a quick learner and a collaborative teammate, passionate about mastering 
              modern software architecture and applying my skills to real-world projects with lasting impact.
            </p>

            <div className="pt-8">
              <a 
                href={myCV} 
                download="CV.pdf"
                className="group px-8 py-3.5 bg-white/[0.03] border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-all inline-flex items-center gap-3 cursor-pointer shadow-xl"
              >
                Download Resume 
                <Download size={20} className="group-hover:translate-y-0.5 transition-transform text-[#38bdf8]" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;