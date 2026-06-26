export const SITE_CONFIG = {
  name: "Mansoor Ali",
  title: "AI Engineer | ML | Computer Vision | Full-Stack Developer",
  description:
    "Personal portfolio of Mansoor Ali — AI Engineer, Machine Learning Engineer, Computer Vision specialist, Frontend and Mobile App Developer. BS AI student at UMT Lahore.",
  url: "https://mansoor-ali.vercel.app",
  email: "mansoora570@gmail.com",
  github: "https://github.com/engrmansoor304",
  linkedin: "https://linkedin.com/in/mansoor-ali-0b9080371",
  huggingface: "https://huggingface.co/Mansoorrr",
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export const ANIMATION_VARIANTS = {
  fadeInUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  staggerContainer: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  },
};

export const TRANSITION_EASE = [0.16, 1, 0.3, 1] as const;

export const COLORS = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  cyan: "#06b6d4",
  blue: "#3b82f6",
  purple: "#a855f7",
  green: "#10b981",
  orange: "#f97316",
  amber: "#f59e0b",
  red: "#ef4444",
  background: "#050816",
};