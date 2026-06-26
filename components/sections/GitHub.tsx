"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const GITHUB_USERNAME = "engrmansoor304";

const STATS_ITEMS = [
  { label: "Repositories", end: 20, suffix: "+" },
  { label: "Commits (2024)", end: 300, suffix: "+" },
  { label: "Stars Earned", end: 15, suffix: "+" },
  { label: "Contributions", end: 500, suffix: "+" },
];

export default function GitHub() {
  return (
    <SectionWrapper id="github">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          badge="GitHub"
          title="Open Source"
          highlight="Contributions"
          subtitle="Actively building and sharing AI projects with the community"
        />

        {/* Animated Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {STATS_ITEMS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center border border-white/5"
            >
              <div className="text-4xl font-black text-gradient">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </div>
              <div className="text-slate-400 text-sm mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-2xl p-2 border border-white/5 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=6366f1&icon_color=8b5cf6&text_color=94a3b8&bg_color=00000000`}
              alt="GitHub Stats"
              width={495}
              height={195}
              className="w-full h-auto rounded-xl"
              unoptimized
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-2xl p-2 border border-white/5 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=6366f1&text_color=94a3b8&bg_color=00000000&langs_count=8`}
              alt="Top Languages"
              width={495}
              height={195}
              className="w-full h-auto rounded-xl"
              unoptimized
            />
          </motion.div>
        </div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass rounded-2xl p-4 border border-white/5 overflow-hidden"
        >
          <Image
            src={`https://ghchart.rshah.org/6366f1/${GITHUB_USERNAME}`}
            alt="GitHub Contributions"
            width={800}
            height={120}
            className="w-full h-auto rounded-xl"
            unoptimized
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mt-8"
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-neon-blue"
          >
            View GitHub Profile →
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}