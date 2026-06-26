"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS } from "@/lib/data";
import { FaTrophy, FaRocket, FaAward } from "react-icons/fa";

const ICONS: Record<string, React.ElementType> = {
  trophy: FaTrophy, rocket: FaRocket, award: FaAward,
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          badge="Achievements"
          title="Key"
          highlight="Milestones"
          subtitle="Notable accomplishments in AI research and development"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach, i) => {
            const Icon = ICONS[ach.icon] || FaTrophy;
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-8 border border-white/5 hover:border-white/15 transition-all duration-300 group text-center"
              >
                <div
                  className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundColor: `${ach.color}20`,
                    border: `1px solid ${ach.color}40`,
                    boxShadow: `0 0 40px ${ach.color}30`,
                  }}
                >
                  <Icon size={36} style={{ color: ach.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{ach.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{ach.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}