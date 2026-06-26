"use client";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge: string;
  title: string;
  highlight: string;
  subtitle?: string;
}

export default function SectionHeading({ badge, title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-16 space-y-4">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="inline-block px-4 py-1.5 rounded-full glass border border-indigo-500/30 text-indigo-400 text-sm font-mono tracking-widest uppercase"
      >
        {badge}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold"
      >
        {title}{" "}
        <span className="text-gradient">{highlight}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}