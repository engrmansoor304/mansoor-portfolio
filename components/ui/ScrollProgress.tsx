"use client";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { motion } from "framer-motion";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] z-[9999] origin-left"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)",
      }}
    />
  );
}