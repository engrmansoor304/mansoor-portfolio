"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/data";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  HiOutlineChip, HiOutlineShieldCheck, HiOutlineFire,
  HiOutlineChartBar, HiOutlineHeart, HiOutlineLightningBolt,
  HiOutlineShoppingCart, HiOutlinePlay,
} from "react-icons/hi";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  "Computer Vision": HiOutlineChip,
  "Machine Learning": HiOutlineLightningBolt,
  "Data Analytics": HiOutlineChartBar,
  "App Development": HiOutlineHeart,
  "Frontend": HiOutlineShoppingCart,
};

const ICON_MAP: Record<string, React.ElementType> = {
  activity: HiOutlineChip,
  shield: HiOutlineShieldCheck,
  flame: HiOutlineFire,
  "bar-chart": HiOutlineChartBar,
  heart: HiOutlineHeart,
  zap: HiOutlineLightningBolt,
  "shopping-cart": HiOutlineShoppingCart,
  play: HiOutlinePlay,
};

const CATEGORIES = ["All", "Computer Vision", "Machine Learning", "Data Analytics", "App Development", "Frontend"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <SectionWrapper id="projects">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Projects"
          title="What I've"
          highlight="Built"
          subtitle="Production-grade AI systems, web apps, and mobile applications"
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-neon-blue"
                  : "glass border border-white/10 text-slate-400 hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => {
              const Icon = ICON_MAP[project.icon] || HiOutlineChip;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group cursor-pointer flex flex-col"
                  style={{
                    boxShadow: `0 0 0 1px ${project.color}10`,
                  }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${project.color}20` }}
                    >
                      <Icon size={24} style={{ color: project.color }} />
                    </div>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full border"
                      style={{
                        color: project.color,
                        borderColor: `${project.color}40`,
                        backgroundColor: `${project.color}10`,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  {project.metrics && (
                    <div className="flex gap-3 mb-4">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex-1 text-center glass rounded-xl p-2 border border-white/5"
                        >
                          <div
                            className="text-sm font-black"
                            style={{ color: project.color }}
                          >
                            {m.value}
                          </div>
                          <div className="text-slate-500 text-xs">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/5"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md font-mono"
                        style={{
                          color: project.color,
                          backgroundColor: `${project.color}15`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        <FaGithub size={14} />
                        Code
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}