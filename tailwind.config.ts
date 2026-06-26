import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        cyan: "#06b6d4",
        neon: "#00fff5",
        "blue-neon": "#3b82f6",
        "purple-neon": "#a855f7",
        glass: "rgba(255,255,255,0.05)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        display: ["Cal Sans", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #050816 0%, #0a0f2e 50%, #050816 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))",
        "neon-gradient": "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "typewriter": "typewriter 3s steps(40) infinite",
        "border-glow": "borderGlow 2s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "matrix": "matrix 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(99,102,241,0.5)" },
          "50%": { boxShadow: "0 0 60px rgba(99,102,241,0.9), 0 0 100px rgba(139,92,246,0.5)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(99,102,241,0.5)" },
          "50%": { borderColor: "rgba(6,182,212,0.8)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        matrix: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      boxShadow: {
        "neon-blue": "0 0 20px rgba(59,130,246,0.6), 0 0 60px rgba(59,130,246,0.3)",
        "neon-purple": "0 0 20px rgba(168,85,247,0.6), 0 0 60px rgba(168,85,247,0.3)",
        "neon-cyan": "0 0 20px rgba(6,182,212,0.6), 0 0 60px rgba(6,182,212,0.3)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "card-hover": "0 25px 80px rgba(99,102,241,0.3)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;