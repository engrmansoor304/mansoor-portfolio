"use client";
import { motion } from "framer-motion";
import { Suspense } from "react";
import TypewriterText from "@/components/ui/TypewriterText";
import MagneticButton from "@/components/ui/MagneticButton";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { HiArrowDown } from "react-icons/hi";
import dynamic from "next/dynamic";
import { useIsMobile } from "@/hooks/useIsMobile";

const StarField = dynamic(() => import("@/components/three/StarField"), {
  ssr: false,
  loading: () => null,
});

const NeuralNetwork = dynamic(() => import("@/components/three/NeuralNetwork"), {
  ssr: false,
  loading: () => null,
});

const TYPEWRITER_WORDS = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Computer Vision Engineer",
  "Frontend Developer",
  "App Developer",
];

const SOCIAL_LINKS = [
  { icon: FaGithub, href: "https://github.com/engrmansoor304", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/mansoor-ali-0b9080371/", label: "LinkedIn" },
  { icon: SiHuggingface, href: "https://huggingface.co/Mansoorrr", label: "HuggingFace" },
  { icon: FaEnvelope, href: "mailto:engrmansoor304@gmail.com", label: "Email" },
];

export default function Hero() {
  const isMobile = useIsMobile();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── 3D Background (desktop only) ── */}
      {!isMobile ? (
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <StarField />
          </Suspense>
        </div>
      ) : (
        /* ── Mobile fallback — pure CSS, zero GPU cost ── */
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25)_0%,transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.18)_0%,transparent_55%)]" />
          <div className="absolute top-16 left-8 w-36 h-36 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-24 right-8 w-44 h-44 bg-purple-600/15 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1.2s" }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-cyan-600/10 rounded-full blur-3xl" />
        </div>
      )}

      {/* ── Neural Network right side (desktop only) ── */}
      {!isMobile && (
        <div className="absolute right-0 top-0 w-1/2 h-full z-0 opacity-40 hidden lg:block">
          <Suspense fallback={null}>
            <NeuralNetwork />
          </Suspense>
        </div>
      )}

      {/* ── Ambient gradient orbs (all screens) ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-[80px]" />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-indigo-400 font-mono text-lg mb-4 tracking-widest"
        >
          
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6"
        >
          <span className="text-gradient">MANSOOR</span>
          <br />
          <span className="text-white">ALI</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-xl md:text-3xl font-semibold text-slate-300 mb-10 h-10"
        >
          <TypewriterText words={TYPEWRITER_WORDS} className="text-gradient" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          BS Artificial Intelligence @ UMT Lahore &bull; Building intelligent
          systems that push the boundaries of what&apos;s possible.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <MagneticButton
            href="/cv/mansoor-cv.pdf"
            variant="primary"
            className="text-base px-8 py-4"
          >
            📄 Download CV
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollTo("projects")}
            variant="secondary"
            className="text-base px-8 py-4"
          >
            🚀 View Projects
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollTo("contact")}
            variant="outline"
            className="text-base px-8 py-4"
          >
            📬 Contact Me
          </MagneticButton>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex items-center justify-center gap-6"
        >
          {SOCIAL_LINKS.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="text-slate-400 hover:text-indigo-400 transition-colors duration-300"
              title={social.label}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-xs font-mono tracking-widest">SCROLL</span>
          <HiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}