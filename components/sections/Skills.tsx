"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILLS } from "@/lib/data";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import {
  FaCode, FaBrain, FaDesktop, FaMobileAlt,
  FaChartBar, FaTools,
} from "react-icons/fa";

const ICONS: Record<string, React.ElementType> = {
  code: FaCode, brain: FaBrain, monitor: FaDesktop,
  smartphone: FaMobileAlt, "bar-chart": FaChartBar, tool: FaTools,
};

function SkillBar({ name, level, color, delay }: {
  name: string; level: number; color: string; delay: number;
}) {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-slate-400 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Skills"
          title="Technical"
          highlight="Arsenal"
          subtitle="A comprehensive toolkit built through hands-on projects and continuous learning"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((category, ci) => {
            const Icon = ICONS[category.icon] || FaCode;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.1, duration: 0.7 }}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon size={20} style={{ color: category.color }} />
                  </div>
                  <h3 className="font-bold text-white text-sm">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={skill.color}
                      delay={si * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skill Tags Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-sm font-mono mb-6 tracking-wider">ALSO FAMILIAR WITH</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["VS Code", "Jupyter", "Google Colab", "Postman", "n8n", "Groq API",
              "Streamlit", "Hugging Face", "AWS", "Git", "Docker"].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass rounded-full text-xs font-mono text-slate-300 border border-white/10 hover:border-indigo-500/40 hover:text-indigo-300 transition-all duration-200 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}