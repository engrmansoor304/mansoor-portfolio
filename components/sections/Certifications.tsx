"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { CERTIFICATIONS } from "@/lib/data";
import {
  FaCode, FaMobileAlt, FaShieldAlt, FaBook,
} from "react-icons/fa";

const ICONS: Record<string, React.ElementType> = {
  code: FaCode, smartphone: FaMobileAlt, shield: FaShieldAlt, book: FaBook,
};

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="Certifications"
          title="Verified"
          highlight="Credentials"
          subtitle="Continuous learning validated by industry certifications"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = ICONS[cert.icon] || FaCode;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                whileHover={{ y: -8, rotateY: 5, scale: 1.03 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300 group text-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{
                    backgroundColor: `${cert.color}20`,
                    border: `1px solid ${cert.color}40`,
                    boxShadow: `0 0 20px ${cert.color}20`,
                  }}
                >
                  <Icon size={28} style={{ color: cert.color }} />
                </div>

                <h3 className="text-white font-bold text-sm mb-2 leading-tight">{cert.title}</h3>
                <p className="text-slate-500 text-xs mb-3">{cert.issuer}</p>
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono"
                  style={{
                    color: cert.color,
                    backgroundColor: `${cert.color}15`,
                    border: `1px solid ${cert.color}30`,
                  }}
                >
                  {cert.year}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}