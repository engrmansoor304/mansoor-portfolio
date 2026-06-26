"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRef } from "react";

interface GlowCardProps {
  className?: string;
  children: React.ReactNode;
  glowColor?: string;
  delay?: number;
}

export default function GlowCard({ className, children, glowColor = "#6366f1", delay = 0 }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        "relative glass rounded-2xl p-6 overflow-hidden group cursor-pointer",
        "before:absolute before:inset-0 before:rounded-2xl before:opacity-0",
        "before:transition-opacity before:duration-300 group-hover:before:opacity-100",
        className
      )}
      style={
        {
          "--glow": glowColor,
          boxShadow: `0 0 0 1px rgba(255,255,255,0.06)`,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}18, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}