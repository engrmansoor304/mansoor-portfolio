import {
  Project, SkillCategory, Experience,
  Education, Certification, Achievement, Service, NavLink
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "GitHub", href: "#github" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "code",
    color: "#6366f1",
    skills: [
      { name: "Python", level: 92, color: "#6366f1" },
      { name: "JavaScript", level: 85, color: "#f59e0b" },
      { name: "C++", level: 70, color: "#06b6d4" },
      { name: "HTML/CSS", level: 90, color: "#f97316" },
      { name: "SQL", level: 78, color: "#10b981" },
      { name: "Dart", level: 75, color: "#8b5cf6" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    color: "#8b5cf6",
    skills: [
      { name: "TensorFlow", level: 88, color: "#f97316" },
      { name: "Keras", level: 85, color: "#ef4444" },
      { name: "PyTorch", level: 80, color: "#ee4b2b" },
      { name: "Scikit-learn", level: 88, color: "#f59e0b" },
      { name: "OpenCV", level: 85, color: "#06b6d4" },
      { name: "NumPy / Pandas", level: 90, color: "#6366f1" },
      { name: "SHAP / Grad-CAM", level: 78, color: "#8b5cf6" },
    ],
  },
  {
    title: "Frontend Development",
    icon: "monitor",
    color: "#06b6d4",
    skills: [
      { name: "React", level: 85, color: "#06b6d4" },
      { name: "Next.js", level: 80, color: "#ffffff" },
      { name: "TailwindCSS", level: 88, color: "#38bdf8" },
      { name: "JavaScript", level: 85, color: "#f59e0b" },
    ],
  },
  {
    title: "App Development",
    icon: "smartphone",
    color: "#10b981",
    skills: [
      { name: "Flutter", level: 82, color: "#06b6d4" },
      { name: "Firebase", level: 78, color: "#f59e0b" },
      { name: "GetX", level: 75, color: "#10b981" },
    ],
  },
  {
    title: "Data Visualization",
    icon: "bar-chart",
    color: "#f59e0b",
    skills: [
      { name: "Power BI", level: 85, color: "#f59e0b" },
      { name: "Matplotlib", level: 88, color: "#6366f1" },
      { name: "Seaborn", level: 82, color: "#06b6d4" },
      { name: "Plotly", level: 78, color: "#8b5cf6" },
      { name: "DAX", level: 75, color: "#f97316" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "tool",
    color: "#f97316",
    skills: [
      { name: "Git / GitHub", level: 90, color: "#f97316" },
      { name: "Streamlit", level: 88, color: "#ef4444" },
      { name: "Hugging Face", level: 82, color: "#f59e0b" },
      { name: "n8n", level: 75, color: "#10b981" },
      { name: "Groq API", level: 80, color: "#8b5cf6" },
      { name: "Google Colab", level: 90, color: "#f59e0b" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Chest X-Ray Pneumonia Detection",
    description:
      "Automated AI system to detect pneumonia from chest X-rays using 4 CNN architectures with clinical-grade PDF report generation via LLM integration.",
    tech: ["TensorFlow", "OpenCV", "Streamlit", "Groq API", "Grad-CAM"],
    metrics: [
      { label: "Accuracy", value: "91.67%" },
      { label: "AUC", value: "0.9698" },
      { label: "F1-Score", value: "93.40%" },
    ],
    features: ["Grad-CAM Visualization", "LLM Clinical PDF Reports", "Multi-Model Comparison", "7-Metric Validation"],
    github: "https://github.com/engrmansoor304/chest-xray-pneumonia-detection",
    live: "https://huggingface.co/spaces/Mansoorrr/chest-xray-pneumonia-detector",
    color: "#6366f1",
    icon: "activity",
    category: "Computer Vision",
  },
  {
    id: 2,
    title: "AI Malware Classifier (XAI)",
    description:
      "Explainable AI malware classification system with MITRE ATT&CK mapping, SHAP explanations, VirusTotal API integration, and 3D threat visualization.",
    tech: ["Scikit-learn", "SHAP", "VirusTotal API", "Python"],
    metrics: [{ label: "Accuracy", value: "95.89%" }],
    features: ["SHAP Explainability", "MITRE ATT&CK Mapping", "3D Visualization", "Threat Intelligence Reports"],
    color: "#ef4444",
    icon: "shield",
    category: "Machine Learning",
  },
  {
    id: 3,
    title: "Wildfire Detection AI",
    description:
      "Deep learning system for early wildfire detection from satellite imagery using PyTorch with heatmap overlays and automated emergency reporting.",
    tech: ["PyTorch", "TorchVision", "Python", "OpenCV"],
    metrics: [{ label: "Accuracy", value: "97.22%" }],
    features: ["Satellite Image Analysis", "Heatmap Overlays", "Emergency Reports", "Real-time Detection"],
    color: "#f97316",
    icon: "flame",
    category: "Computer Vision",
  },
  {
    id: 4,
    title: "Power BI Attendance Dashboard",
    description:
      "Enterprise-grade interactive Power BI dashboard for student attendance monitoring with 20,000+ records, KPI cards, and advanced DAX measures.",
    tech: ["Power BI", "DAX", "Power Query", "Excel"],
    features: ["20,000+ Records", "KPI Cards", "Advanced DAX", "Interactive Drill-through"],
    color: "#f59e0b",
    icon: "bar-chart",
    category: "Data Analytics",
  },
  {
    id: 5,
    title: "Clinic Management System",
    description:
      "Full-featured mobile clinic management app with role-based access control, appointment scheduling, patient records, and analytics dashboard.",
    tech: ["Flutter", "Firebase", "GetX", "Dart"],
    features: ["RBAC Authentication", "Appointment Scheduling", "Patient Records", "Analytics"],
    color: "#10b981",
    icon: "heart",
    category: "App Development",
  },
  {
    id: 6,
    title: "AI Adaptive Recovery System",
    description:
      "Intelligent recovery optimization system using machine learning to personalize rehabilitation plans with real-time progress visualization.",
    tech: ["Python", "Scikit-learn", "Matplotlib", "Pandas"],
    features: ["ML Personalization", "Progress Visualization", "Adaptive Plans", "Data Analytics"],
    color: "#8b5cf6",
    icon: "zap",
    category: "Machine Learning",
  },
  {
    id: 7,
    title: "Amazon Clone",
    description:
      "Pixel-perfect Amazon e-commerce frontend clone with full product listings, cart functionality, and responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive Design", "Product Listings", "Cart System", "Search Functionality"],
    color: "#f59e0b",
    icon: "shopping-cart",
    category: "Frontend",
  },
  {
    id: 8,
    title: "Netflix Clone",
    description:
      "Cinematic Netflix-inspired streaming platform clone with dynamic content rows, hero banners, and smooth hover animations.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Dynamic Rows", "Hero Banner", "Hover Animations", "Responsive UI"],
    color: "#ef4444",
    icon: "play",
    category: "Frontend",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Flutter App Developer Intern",
    company: "LEMDA",
    period: "Sep 2024 – Nov 2024",
    description: [
      "Developed cross-platform mobile applications using Flutter and Dart",
      "Integrated Firebase backend for authentication, Firestore database, and cloud storage",
      "Implemented GetX state management for scalable app architecture",
      "Collaborated with design and backend teams to deliver production-ready features",
      "Optimized app performance and reduced load times by 40%",
    ],
    tech: ["Flutter", "Dart", "Firebase", "GetX"],
    color: "#06b6d4",
  },
];

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "BS Artificial Intelligence",
    institution: "University of Management & Technology (UMT)",
    period: "2023 – 2027",
    cgpa: "3.7/ 4.0",
    description:
      "Pursuing a comprehensive degree in AI with coursework spanning Deep Learning, Computer Vision, Data Mining, Data Visualization, Statistics, and Software Engineering. Active in AI research projects and lab assignments.",
    color: "#6366f1",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: "Basics of Python",
    issuer: "Kaggle / Online Platform",
    year: "2023",
    color: "#6366f1",
    icon: "code",
  },
  {
    id: 2,
    title: "Flutter Internship Certificate",
    issuer: "LEMDA",
    year: "2024",
    color: "#06b6d4",
    icon: "smartphone",
  },
  {
    id: 3,
    title: "AWS IAM Security Workshop",
    issuer: "Amazon Web Services",
    year: "2024",
    color: "#f59e0b",
    icon: "shield",
  },
  {
    id: 4,
    title: "IELTS Master Class",
    issuer: "British Council",
    year: "2024",
    color: "#8b5cf6",
    icon: "book",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: "Tier-S Malware Detection Project",
    description:
      "Built a Tier-S graded explainable AI malware classifier with 95.89% accuracy, MITRE ATT&CK mapping, and 3D threat visualization.",
    icon: "trophy",
    color: "#f59e0b",
  },
  {
    id: 2,
    title: "Multiple AI Apps on Hugging Face",
    description:
      "Deployed production-grade AI applications including chest X-ray pneumonia detector on Hugging Face Spaces with live public access.",
    icon: "rocket",
    color: "#6366f1",
  },
  {
    id: 3,
    title: "AWS Security Workshop Participant",
    description:
      "Participated in hands-on AWS IAM Security Workshop, gaining expertise in cloud identity management and access control policies.",
    icon: "award",
    color: "#10b981",
  },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "AI Solutions",
    description: "End-to-end AI system design and deployment using state-of-the-art models.",
    icon: "cpu",
    color: "#6366f1",
    features: ["Custom Model Training", "LLM Integration", "Model Deployment", "API Development"],
  },
  {
    id: 2,
    title: "Computer Vision",
    description: "Advanced image and video analysis systems for real-world applications.",
    icon: "eye",
    color: "#8b5cf6",
    features: ["Object Detection", "Image Classification", "Grad-CAM Explainability", "Medical Imaging"],
  },
  {
    id: 3,
    title: "Machine Learning",
    description: "Predictive modeling, classification, and regression systems tailored to your data.",
    icon: "trending-up",
    color: "#06b6d4",
    features: ["Data Preprocessing", "Feature Engineering", "Model Selection", "XAI (SHAP)"],
  },
  {
    id: 4,
    title: "Data Analytics",
    description: "Transform raw data into actionable business insights with visual storytelling.",
    icon: "bar-chart-2",
    color: "#f59e0b",
    features: ["EDA & Cleaning", "Statistical Analysis", "Predictive Analytics", "KPI Design"],
  },
  {
    id: 5,
    title: "Power BI Dashboards",
    description: "Enterprise-grade interactive dashboards with advanced DAX and Power Query.",
    icon: "pie-chart",
    color: "#f97316",
    features: ["Interactive Reports", "DAX Measures", "Power Query ETL", "KPI Cards"],
  },
  {
    id: 6,
    title: "Frontend Development",
    description: "Modern, performant web applications with stunning UI/UX design.",
    icon: "monitor",
    color: "#10b981",
    features: ["React / Next.js", "TailwindCSS", "Animations", "Responsive Design"],
  },
  {
    id: 7,
    title: "Mobile App Development",
    description: "Cross-platform mobile apps with native performance using Flutter.",
    icon: "smartphone",
    color: "#ef4444",
    features: ["Flutter Apps", "Firebase Integration", "UI/UX Design", "App Store Deployment"],
  },
];