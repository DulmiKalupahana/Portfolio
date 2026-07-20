import { Code2, MonitorSmartphone, DatabaseZap } from "lucide-react";

function Stack() {
  const categories = [
    { title: "Programming Languages", icon: <Code2 className="text-[#38bdf8]" />, skills: ["Java", "Python", "C++", "JavaScript", "Kotlin"] },
    { title: "Web & Mobile", icon: <MonitorSmartphone className="text-[#38bdf8]" />, skills: ["HTML", "Tailwind", "React", "Node.js", "Android Studio"] },
    { title: "Databases & Tools", icon: <DatabaseZap className="text-[#38bdf8]" />, skills: ["MySQL", "MongoDB", "Git", "Docker", "Figma"] }
  ];

  return (
    <section className="py-24 px-6 bg-grid">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-[#38bdf8] mb-2 tracking-widest text-sm">// TECH_STACK</p>
        <h2 className="text-5xl font-bold mb-16">Tools of the trade</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat.title} className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.04] transition-all">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white/5 rounded-xl">{cat.icon}</div>
                <h3 className="text-xl font-semibold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span key={skill} className="px-4 py-2 bg-black border border-white/10 rounded-lg text-sm text-gray-400">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Stack;