"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";

const LINKS = [
  { icon: FaGithub, href: "https://github.com/engrmansoor304" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/engrmansoor304" },
  { icon: SiHuggingface, href: "https://huggingface.co/Mansoorrr" },
  { icon: FaEnvelope, href: "mailto:engrmansoor304@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center md:text-left"
        >
          <div className="text-gradient font-black text-2xl font-mono mb-1">MA.</div>
          <p className="text-slate-500 text-sm">
            AI Engineer · ML · Computer Vision · Full-Stack
          </p>
        </motion.div>

        <div className="flex items-center gap-5">
          {LINKS.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              className="text-slate-500 hover:text-indigo-400 transition-colors duration-300"
            >
              <link.icon size={18} />
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-slate-600 text-xs flex items-center gap-1.5"
        >
          Built with <FaHeart className="text-red-500" size={12} /> by Mansoor Ali © {new Date().getFullYear()}
        </motion.p>
      </div>
    </footer>
  );
}