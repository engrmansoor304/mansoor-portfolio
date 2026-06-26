export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  features: string[];
  github?: string;
  live?: string;
  color: string;
  icon: string;
  category: string;
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
  color: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  description: string;
  color: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  year: string;
  color: string;
  icon: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}