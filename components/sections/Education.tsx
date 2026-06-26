"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { EDUCATION } from "@/lib/data";
import { HiAcademicCap } from "react-icons/hi";

export default function Education() {
  return (
    <SectionWrapper id="education">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          badge="Education"
          title="Academic"
          highlight="Journey"
          subtitle="Building a strong foundation in Artificial Intelligence"
        />

        {EDUCATION.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            className="glass rounded-2xl p-8 border border-white/5 hover:border-indigo-500/20 transition-all duration-300"
            style={{ boxShadow: `0 0 40px ${edu.color}08` }}
          >
            <div className="flex flex-wrap items-start gap-6">
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${edu.color}20`, border: `1px solid ${edu.color}30` }}
              >
                <HiAcademicCap size={32} style={{ color: edu.color }} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-white font-black text-2xl">{edu.degree}</h3>
                    <p className="text-indigo-400 font-semibold text-lg">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <div
                      className="px-4 py-1.5 rounded-full text-xs font-mono mb-2"
                      style={{
                        color: edu.color,
                        backgroundColor: `${edu.color}15`,
                        border: `1px solid ${edu.color}30`,
                      }}
                    >
                      {edu.period}
                    </div>
                    <div className="text-2xl font-black text-gradient">{edu.cgpa}</div>
                    <div className="text-slate-500 text-xs">CGPA</div>
                  </div>
                </div>

                <p className="text-slate-400 leading-relaxed">{edu.description}</p>

                {/* Coursework tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {["Deep Learning", "Computer Vision", "Data Mining", "Data Visualization",
                    "Statistics", "Software Engineering", "OOP", "Algorithms"].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-lg text-xs glass border border-white/10 text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}