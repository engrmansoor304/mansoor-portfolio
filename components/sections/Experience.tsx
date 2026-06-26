"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCES } from "@/lib/data";
import { HiCheckCircle } from "react-icons/hi";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          badge="Experience"
          title="Work"
          highlight="History"
          subtitle="Real-world industry experience building production applications"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="relative pl-16 pb-12"
            >
              {/* Dot */}
              <div
                className="absolute left-0 top-2 w-12 h-12 rounded-xl flex items-center justify-center z-10"
                style={{ backgroundColor: `${exp.color}20`, border: `1px solid ${exp.color}40` }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: exp.color }}
                />
              </div>

              {/* Card */}
              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-white font-bold text-xl">{exp.role}</h3>
                    <p className="text-indigo-400 font-semibold">{exp.company}</p>
                  </div>
                  <span
                    className="px-4 py-1.5 rounded-full text-xs font-mono"
                    style={{
                      color: exp.color,
                      backgroundColor: `${exp.color}15`,
                      border: `1px solid ${exp.color}30`,
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-5">
                  {exp.description.map((point, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.07 }}
                      className="flex items-start gap-3 text-slate-400 text-sm"
                    >
                      <HiCheckCircle
                        size={16}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: exp.color }}
                      />
                      {point}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-mono"
                      style={{
                        color: exp.color,
                        backgroundColor: `${exp.color}10`,
                        border: `1px solid ${exp.color}20`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}