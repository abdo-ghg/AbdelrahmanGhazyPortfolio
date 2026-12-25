import {
  Brain,
  Eye,
  MessageSquare,
  Database,
  Cloud,
  Code2,
  GitBranch,
  Box,
  BarChart3,
  Cpu,
} from "lucide-react";
import {
  CONFERENCE_IMAGE,
  HACKATHON_IMAGE,
  IEEE_BRANCH_IMAGE,
  IEEE_TECHNICAL_IMAGE,
  MAHARA_CERT_IMAGE,
  MAHARA_CERT_PDF,
  NASA_CERT_IMAGE,
  NASA_CERT_PDF,
  NASA_POSTER,
  NTI_CERT_IMAGE,
  PROFILE_IMAGE,
  ROBOTECH_CERT_IMAGE,
  ROBOTECH_TRAINING_IMAGE,
  UN_HABITAT_IMAGE,
  WORKSHOP_IMAGE,
} from "./assets";

export const SOCIALS = {
  email: "abdelrahmanbakrghazy@gmail.com",
  githubUrl: "https://github.com/abdo-ghg",
  githubLabel: "github.com/abdo-ghg",
  linkedinUrl: "https://www.linkedin.com/in/abdelrahman-bakr-mabrouk-ghazy-7606053b0",
  linkedinLabel: "linkedin.com/in/abdelrahman-bakr-mabrouk-ghazy",
  mapsUrl: "https://maps.google.com/?q=Cairo,+Egypt",
};

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export const INTERESTS = [
  { label: "Machine Learning", icon: Brain },
  { label: "Deep Learning", icon: Cpu },
  { label: "Computer Vision", icon: Eye },
  { label: "Large Language Models", icon: MessageSquare },
  { label: "RAG", icon: Database },
  { label: "Data Science", icon: BarChart3 },
  { label: "Backend Development", icon: Code2 },
  { label: "Software Engineering", icon: Box },
  { label: "Docker", icon: Box },
  { label: "Cloud", icon: Cloud },
  { label: "Git", icon: GitBranch },
];

export const SKILLS: { category: string; items: string[] }[] = [
  {
    category: "Programming Languages",
    items: ["Python", "SQL", "C++", "Java", "C#", "JavaScript", "TypeScript"],
  },
  {
    category: "AI & Agent Frameworks",
    items: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "Scikit-learn",
      "XGBoost",
      "ChromaDB",
      "OpenCV",
    ],
  },
  {
    category: "Backend & Engineering",
    items: [
      "FastAPI",
      "Next.js",
      "Flask",
      "Streamlit",
      "Pydantic",
      "MCP",
      "LangSmith",
      "Pytest",
      "Docker",
      "Git & GitHub",
      "SQLAlchemy",
    ],
  },
  {
    category: "AI Specializations",
    items: [
      "Multi-Agent Systems",
      "LLMs & Hybrid RAG",
      "RL Alignment",
      "Computer Vision (ViT/DeiT/ConvNeXt)",
      "NLP",
      "Prompt Engineering",
      "Feature Engineering",
      "Cross-Validation",
    ],
  },
  {
    category: "Data & BI",
    items: ["Pandas", "NumPy", "Power BI", "Tableau", "Matplotlib", "Seaborn"],
  },
  {
    category: "Leadership & Soft Skills",
    items: [
      "Committee Leadership (51 Members)",
      "Technical Instruction",
      "Public Speaking",
      "Research Communication",
      "Client Scoping",
    ],
  },
];

export const EXPERIENCE = [
  {
    org: "IEEE Al-Azhar Student Branch",
    role: "Head of AI & ML Committee (prev. Instructor) · 2024 – Present",
    icon: "graduation",
    bullets: [
      "Leading a 51-member AI & ML Committee, directing curriculum, technical tracks, and mentorship.",
      "Delivered 5 Data Science sessions (Code Baker 12.0) to 15 students; earned a Certificate of Appreciation (Oct 2026).",
      "Supported 2 technical camps and 1 public-speaking event for 30 attendees.",
    ],
  },
  {
    org: "Freelance AI/ML Engineer & Data Analyst",
    role: "Independent · Dec 2025 – Present",
    icon: "sparkles",
    bullets: [
      "Delivered 6 end-to-end client engagements (EDA → modeling → deployment) across 4 clients.",
      "Built computer vision, NLP, LLM/RAG assistants, and business intelligence dashboards.",
      "Converted 100% of client briefs into scoped specs focused on measurable ROI, retention, and CLV.",
    ],
  },
  {
    org: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    role: "Data Science Track Fellow · Jul 2026 – Dec 2026",
    icon: "book",
    bullets: [
      "Completed intensive applied Data Science & AI engineering track culminating in the FinPulse capstone.",
      "Engineered a bilingual FinTech Hybrid RAG + HITL agent platform with 23/23 passing automated tests.",
    ],
  },
  {
    org: "United Nations Habitat — World Urban Forum (WUF12)",
    role: "Volunteer · Nov 2024",
    icon: "heart",
    bullets: [
      "Supported UN-Habitat operations and international delegate logistics during WUF12 in Cairo.",
      "Earned an official Certificate of Appreciation for operational coordination and team support.",
    ],
  },
  {
    org: "NTI · National Telecommunication Institute",
    role: "ML & Data Analysis Trainee (95%, 90 hrs) · Jul – Aug 2025",
    icon: "book",
    bullets: [
      "Completed Digital Egypt Youth ML for Data Analysis program with a 95% final score.",
      "Mastered preprocessing, EDA, feature engineering, model evaluation, and Python ML workflows.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "project-ventureforge",
    title: "VentureForge — AI Content Pipeline & RL Alignment",
    role: "B.Sc. Graduation Project · Ain Shams University",
    featured: true,
    tech: ["LangGraph", "LangChain", "DeepSeek API", "Pydantic", "RL Alignment", "Multi-Agent"],
    description:
      "Built the end-to-end Create-Content multi-agent pipeline (Strategy → Writer + Humanizer Skill → structured Markdown/JSON export) within an AI startup orchestration platform, with multi-draft critic review and RL alignment roadmap.",
    impact:
      "6-dimension evaluation rubric improved across voice, hook, CTA, and copy hygiene to 9.5/10 guardrail compliance.",
    image: "/media/projects/ventureforge-project.svg",
    github: "https://github.com/abdo-ghg/Venture_Forge_Al_Multi_Agent_Orchestration_Platform-",
  },
  {
    id: "project-finpulse",
    title: "FinPulse — FinTech CX & Financial Intelligence",
    role: "DEPI Capstone Project · Dec 2026",
    featured: true,
    tech: ["FastAPI", "Next.js 14", "ChromaDB Hybrid RAG", "Gemini API", "HITL", "Pytest"],
    description:
      "Bilingual (AR/EN) FinTech AI platform combining ChromaDB + TF-IDF Hybrid RAG policy retrieval, a hybrid Gemini agent orchestrator with HITL gates, prompt-injection filtering, deterministic Decimal installment calculators, and profit forecasting.",
    impact: "23 of 23 automated pytest checks passing.",
    image: "/media/projects/finpulse-project.svg",
    github: "https://github.com/abdo-ghg/DEPI-Project",
  },
  {
    id: "project-emotion-detection",
    title: "Facial Emotion Detection System — Kaggle 1st Place",
    role: "Deep Learning Researcher",
    featured: true,
    tech: ["PyTorch", "ViT-Base", "DeiT-Small", "ConvNeXt-Tiny", "DDP", "AMP/FP16", "SWA"],
    description:
      "Multi-architecture PyTorch computer vision pipeline combining ViT-Base, DeiT-Small, ConvNeXt-Tiny, and VGG-CNN with DDP multi-GPU training, torch.compile, perceptual hashing, TTA, and SWA.",
    impact: "Achieved 91.4% validation accuracy and ranked 1st place overall among all Kaggle teams.",
    image: "/media/projects/emotion-detection-project.svg",
    github: "https://github.com/abdo-ghg",
  },
  {
    id: "project-shakhssly",
    title: "Shakhssly — Arabic AI Telemedicine",
    role: "AI Product Contributor",
    tech: ["Python", "Flask", "LLM", "Arabic NLP", "Healthcare AI"],
    description:
      "AI-powered telemedicine platform with an Arabic medical chatbot named ودود (Wadoud) for symptom triage and clinic workflow support.",
    impact: "Brings conversational AI and digital triage support into an Arabic healthcare context.",
    image: "/media/projects/shakhssly-project.svg",
    github: "https://github.com/abdo-ghg",
  },
  {
    id: "project-vitamin-deficiency",
    title: "Vitamin Deficiency Prediction System",
    role: "ML / Healthcare AI Builder",
    tech: ["Python", "XGBoost", "SVR/SVC", "Scikit-Learn", "RFECV"],
    description:
      "Dual-task prediction framework (severity regression & disease classification) using BMI/age bucketing, Yeo-Johnson transformations, RFECV/SelectKBest, and explainable offline inference across 4 model families.",
    impact: "Combined regression and classification to support practical health-data decision making.",
    image: "/media/projects/vitamin-deficiency-project.svg",
    github: "https://github.com/abdo-ghg",
  },
  {
    id: "project-retail-segmentation",
    title: "Retail Buyer Segmentation System",
    role: "Data Science & ML Engineer",
    tech: ["Flask", "Scikit-Learn", "K-Means", "XGBoost", "5-Fold CV"],
    description:
      "End-to-end customer intelligence platform using K-Means clustering on 23 engineered features and 6 tuned classifiers deployed via Flask with batch CSV inference.",
    impact: "Achieved 99.55% accuracy with Logistic Regression on 5-fold stratified cross-validation.",
    image: "/media/projects/retail-buyer-segmentation-project.svg",
    github: "https://github.com/abdo-ghg",
  },
  {
    id: "project-boomerang",
    title: "Boomerang — Startup Retention Analytics",
    role: "Founder / Product Builder",
    tech: ["Python", "SQL", "Retention KPIs", "CLV", "RFM"],
    description:
      "Customer retention and repeat-purchase analytics tool tracking 5 retention KPIs (repeat rate, CLV, cohort retention, churn, RFM) for Egyptian startup founders.",
    impact: "Turns raw order behavior into actionable retention and revenue growth insights.",
    image: "/media/projects/boomerang-project.svg",
  },
  {
    id: "project-autograd",
    title: "Custom Autograd & Neural Network Engine",
    role: "AI Systems Builder",
    tech: ["Python", "NumPy", "Autograd", "Backpropagation"],
    description:
      "Built an automatic differentiation engine from scratch, including computational graphs, reverse-mode backpropagation, tensor operations, and custom training loops.",
    impact: "Demonstrates deep first-principles mastery of modern deep-learning frameworks.",
    image: "/media/projects/autograd-engine-project.svg",
    github: "https://github.com/abdo-ghg",
  },
];

export const ACHIEVEMENTS = [
  { value: "1st", label: "Place — Kaggle Emotion Detection Competition (91.4% Val Acc)" },
  { value: "51", label: "Members Led — Head of AI & ML Committee, IEEE Al-Azhar" },
  { value: "99.55%", label: "Retail Buyer Segmentation Accuracy (5-Fold Stratified CV)" },
  { value: "6+", label: "End-to-End Applied AI & Data Client Systems Delivered" },
];

export const CERTIFICATIONS = [
  {
    title: "InnovEgypt Summer 2026 — Winner & Graduate (45 hrs)",
    issuer: "TIEC · Technology Innovation & Entrepreneurship Center",
    date: "August 2026",
    image: WORKSHOP_IMAGE,
    link: "https://abdelrahmanghazy.tech",
  },
  {
    title: "NASA International Space Apps Challenge — Cairo Local Lead",
    issuer: "NASA Space Apps Challenge",
    date: "2026",
    image: NASA_CERT_IMAGE,
    link: NASA_CERT_PDF,
  },
  {
    title: "Machine Learning for Data Analysis (Score 95%, 90 hrs)",
    issuer: "NTI · National Telecommunication Institute",
    date: "August 2025",
    image: NTI_CERT_IMAGE,
    link: NTI_CERT_IMAGE,
  },
  {
    title: "Python Programming Basics",
    issuer: "ITI MaharaTech — AI Academy",
    date: "November 2025",
    image: MAHARA_CERT_IMAGE,
    link: MAHARA_CERT_PDF,
  },
  {
    title: "Sprints & Microsoft AI/ML Camp",
    issuer: "Sprints · Microsoft",
    date: "2025",
    image: CONFERENCE_IMAGE,
    link: "https://abdelrahmanghazy.tech",
  },
  {
    title: "RoboTech Summer Training — Certificate of Appreciation",
    issuer: "RoboTech ASU",
    date: "2024 – 2025",
    image: ROBOTECH_CERT_IMAGE,
    link: ROBOTECH_CERT_IMAGE,
  },
];

export const GALLERY: { label: string; image?: string }[] = [
  { label: "Portrait", image: PROFILE_IMAGE },
  { label: "NASA Space Apps — Team Orbit5", image: NASA_POSTER },
  { label: "NASA Space Apps Certificate", image: NASA_CERT_IMAGE },
  { label: "Machine Learning for Data Analysis — NTI", image: NTI_CERT_IMAGE },
  { label: "RoboTech Summer Training", image: ROBOTECH_TRAINING_IMAGE },
  { label: "Python Programming Basics — ITI", image: MAHARA_CERT_IMAGE },
  { label: "IEEE Al-Azhar Student Branch", image: IEEE_BRANCH_IMAGE },
  { label: "IEEE technical sessions", image: IEEE_TECHNICAL_IMAGE },
  { label: "UN Habitat — World Urban Forum", image: UN_HABITAT_IMAGE },
  { label: "Conferences", image: CONFERENCE_IMAGE },
  { label: "Workshops & camps", image: WORKSHOP_IMAGE },
  { label: "Hackathons", image: HACKATHON_IMAGE },
];
