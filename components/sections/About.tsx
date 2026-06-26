"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import { FaBrain, FaEye, FaCode, FaMobileAlt, FaDatabase } from "react-icons/fa";
import { SiTensorflow } from "react-icons/si";

const EXPERTISE = [
  { icon: FaBrain, label: "Machine Learning", color: "#6366f1" },
  { icon: SiTensorflow, label: "Deep Learning", color: "#f97316" },
  { icon: FaEye, label: "Computer Vision", color: "#06b6d4" },
  { icon: FaCode, label: "Web Development", color: "#10b981" },
  { icon: FaMobileAlt, label: "Mobile Apps", color: "#8b5cf6" },
  { icon: FaDatabase, label: "Data Analytics", color: "#f59e0b" },
];

const STATS = [
  { value: "8+", label: "Projects Built" },
  { value: "95%+", label: "Best AI Accuracy" },
  { value: "3", label: "Languages Mastered" },
  { value: "5+", label: "AI Models Deployed" },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="About Me"
          title="Who I"
          highlight="Am"
          subtitle="Passionate about building intelligent systems that solve real-world problems"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <p className="text-slate-300 text-lg leading-relaxed">
                I&apos;m{" "}
                <span className="text-gradient font-semibold">Mansoor Ali</span>,
                a passionate AI Engineer pursuing my BS in Artificial Intelligence at the{" "}
                <span className="text-indigo-400 font-medium">
                  University of Management &amp; Technology (UMT)
                </span>
                , Lahore. I specialize in building intelligent, scalable systems
                across the full AI/ML pipeline from raw data to deployed models.
              </p>
              <p className="text-slate-400 leading-relaxed">
                With hands-on experience in deep learning, computer vision, and
                explainable AI, I&apos;ve built production-grade applications that
                achieve 91–97% accuracy. I combine strong ML fundamentals with
                modern frontend and mobile development skills to deliver end-to-end
                AI-powered solutions.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My passion lies at the intersection of AI research and real-world
                impact from medical imaging systems to intelligent dashboards and
                mobile applications. I&apos;m driven by curiosity, precision, and the
                ambition to pursue a Master&apos;s degree in AI abroad.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="glass rounded-xl p-4 text-center border border-indigo-500/20"
                >
                  <div className="text-3xl font-black text-gradient">{stat.value}</div>
                  <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Expertise Cards */}
          <div className="grid grid-cols-2 gap-4">
            {EXPERTISE.map((item, i) => (
              <GlowCard key={item.label} delay={i * 0.1} glowColor={item.color}>
                <div className="flex flex-col items-center text-center gap-3 py-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon size={24} style={{ color: item.color }} />
                  </div>
                  <span className="text-slate-200 font-semibold text-sm">{item.label}</span>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}