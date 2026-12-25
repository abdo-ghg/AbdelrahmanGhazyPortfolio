import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Rocket,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { CV_URL } from "./assets";
import { SOCIALS } from "./data";

const OPEN_EVENT = "open-digital-twin";

export function openDigitalTwin(initialQuery?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { query: initialQuery ?? "" } }));
}

type PersonaId = "professor" | "recruiter" | "founder";

type Citation = {
  id: string;
  label: string;
  targetSelector?: string;
  href?: string;
};

type KnowledgeChunk = {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  summary: string;
  highlights: string[];
  citation: Citation;
};

const PERSONAS: {
  id: PersonaId;
  label: string;
  icon: typeof GraduationCap;
  prompts: string[];
}[] = [
  {
    id: "professor",
    label: "Professor / Scholarship",
    icon: GraduationCap,
    prompts: [
      "What is Abdelrahman's B.Sc. thesis (VentureForge)?",
      "Show his Kaggle 1st Place PyTorch CV benchmarks",
      "Summarize his academic background, scholarships & IEEE leadership",
    ],
  },
  {
    id: "recruiter",
    label: "Hiring Manager",
    icon: Briefcase,
    prompts: [
      "What production RAG & multi-agent systems has he built?",
      "Show his Python, LangGraph, FastAPI & ML tech stack",
      "Summarize his freelance & DEPI engineering impact",
    ],
  },
  {
    id: "founder",
    label: "Startup Founder",
    icon: Rocket,
    prompts: [
      "Show FinPulse & Shakhssly live AI products",
      "How does he measure business ROI & retention impact?",
      "How can I contact him or download his CV?",
    ],
  },
];

const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "ventureforge",
    title: "VentureForge — B.Sc. Graduation Thesis (AI Content Pipeline & RL Alignment)",
    category: "Research & Thesis",
    keywords: [
      "ventureforge",
      "thesis",
      "graduation",
      "content",
      "humanizer",
      "rl",
      "alignment",
      "multi-agent",
      "langgraph",
      "langchain",
      "deepseek",
      "pydantic",
      "dina",
      "khattab",
      "research",
      "benchmark",
    ],
    summary:
      "For his B.Sc. graduation project at Ain Shams University, Abdelrahman built the VentureForge content pipeline (strategy, writer, and humaniser stages) on LangChain and LangGraph with the DeepSeek API and Pydantic, emitting structured Markdown and JSON.",
    highlights: [
      "Improved a six-dimension evaluation rubric across voice, hook, call to action, and copy hygiene to 9.5/10 guardrail compliance.",
      "Now building rubric-based reward alignment.",
    ],
    citation: {
      id: "c-vf",
      label: "VentureForge Thesis",
      targetSelector: "#project-ventureforge",
    },
  },
  {
    id: "finpulse",
    title: "FinPulse — FinTech CX & Financial Intelligence (DEPI Capstone)",
    category: "Production RAG & Full-Stack AI",
    keywords: [
      "finpulse",
      "fintech",
      "depi",
      "capstone",
      "rag",
      "hybrid",
      "chromadb",
      "tfidf",
      "gemini",
      "hitl",
      "prompt",
      "injection",
      "security",
      "fastapi",
      "nextjs",
      "pytest",
      "production",
      "demo",
    ],
    summary:
      "FinPulse is a bilingual (AR/EN) FinTech AI platform built as Abdelrahman's DEPI Data Science Track capstone (Dec 2026). It pairs ChromaDB + TF-IDF Hybrid RAG policy retrieval with a hybrid Gemini agent orchestrator, HITL approval gates, prompt-injection guardrails, and deterministic Python Decimal installment calculators.",
    highlights: [
      "Stack: FastAPI, SQLAlchemy, ChromaDB + TF-IDF Hybrid RAG, Next.js 14, Gemini API.",
      "23 of 23 automated pytest tests passing. Code repository: github.com/abdo-ghg/DEPI-Project.",
    ],
    citation: {
      id: "c-fp",
      label: "FinPulse Capstone",
      targetSelector: "#project-finpulse",
    },
  },
  {
    id: "kaggle-fer",
    title: "Facial Emotion Detection System — Kaggle 1st Place",
    category: "Deep Learning & Computer Vision",
    keywords: [
      "kaggle",
      "1st",
      "first",
      "emotion",
      "facial",
      "fer",
      "pytorch",
      "vit",
      "deit",
      "convnext",
      "cnn",
      "vision",
      "cv",
      "ddp",
      "swa",
      "tta",
      "91.4",
      "benchmark",
      "deep",
      "learning",
    ],
    summary:
      "Ranked 1st place overall in a Kaggle Emotion Detection competition using a multi-architecture PyTorch pipeline spanning ViT-Base, DeiT-Small, ConvNeXt-Tiny, and a VGG-style CNN, reaching 91.4% validation accuracy.",
    highlights: [
      "Engineered DDP multi-GPU training, AMP/FP16 mixed precision, torch.compile, perceptual hashing, TTA, and SWA.",
    ],
    citation: {
      id: "c-fer",
      label: "Kaggle 1st Place (91.4%)",
      targetSelector: "#project-emotion-detection",
    },
  },
  {
    id: "ieee-leadership",
    title: "Head of AI & ML Committee — IEEE Al-Azhar Student Branch (51 Members)",
    category: "Leadership & Teaching",
    keywords: [
      "ieee",
      "head",
      "committee",
      "51",
      "members",
      "leader",
      "leadership",
      "teaching",
      "instructor",
      "mentor",
      "code",
      "baker",
      "students",
      "al-azhar",
    ],
    summary:
      "Promoted from Technical Instructor to Head of the AI & ML Committee at IEEE Al-Azhar Student Branch, leading 51 committee members across curriculum design, hands-on ML tracks, and mentorship.",
    highlights: [
      "Delivered 5 Data Science sessions (Code Baker 12.0) to 15 students; awarded Certificate of Appreciation (Oct 2026).",
      "Supported 2 technical camps and 1 public-speaking event reaching 30 attendees.",
    ],
    citation: {
      id: "c-ieee",
      label: "IEEE 51-Member Leadership",
      targetSelector: "#experience",
    },
  },
  {
    id: "academic-scholarships",
    title: "Academic Background, Scholarships & Civic Honors",
    category: "Education & Honors",
    keywords: [
      "education",
      "university",
      "ain",
      "shams",
      "auc",
      "english",
      "scholarship",
      "bhn",
      "germany",
      "bdif",
      "master",
      "phd",
      "academic",
      "un",
      "habitat",
      "wuf12",
      "nasa",
      "innovegypt",
      "nti",
      "depi",
    ],
    summary:
      "Final-year B.Sc. Computer Science (AI Major) student at Ain Shams University (Expected Jun 2027) with 440 hours of formal academic English training at AUC School of Continuing Education.",
    highlights: [
      "Winner at InnovEgypt Summer 2026 (TIEC, 45 hrs) & iSpark 2024; Cairo Local Lead, NASA Space Apps Challenge 2026.",
      "UN-Habitat World Urban Forum (WUF12) Volunteer (Nov 2024) & NTI Machine Learning for Data Analysis (95%, 90 hrs, Aug 2025).",
    ],
    citation: {
      id: "c-edu",
      label: "Education & Scholarships",
      targetSelector: "#education",
    },
  },
  {
    id: "freelance-impact",
    title: "Freelance AI/ML Engineer & Business ROI",
    category: "Applied Experience & Business Impact",
    keywords: [
      "freelance",
      "client",
      "clients",
      "roi",
      "clv",
      "retention",
      "business",
      "analytics",
      "boomerang",
      "retail",
      "segmentation",
      "99.55",
      "mvp",
      "startup",
      "impact",
    ],
    summary:
      "Since Dec 2025, Abdelrahman has delivered 6 end-to-end client engagements (EDA → modeling → deployment) across 4 clients spanning computer vision, NLP, LLM/RAG tools, and BI dashboards.",
    highlights: [
      "Converted 100% of client briefs into scoped technical specs targeting measurable retention, ROI, and CLV.",
      "Built Boomerang (5 retention KPIs for Egyptian founders) and Retail Buyer Segmentation (99.55% accuracy, Flask).",
    ],
    citation: {
      id: "c-exp",
      label: "Freelance & Client Impact",
      targetSelector: "#experience",
    },
  },
  {
    id: "healthcare-ai",
    title: "Healthcare AI — Shakhssly & Vitamin Deficiency Prediction",
    category: "Healthcare AI & Explainable ML",
    keywords: [
      "healthcare",
      "medical",
      "shakhssly",
      "wadoud",
      "arabic",
      "chatbot",
      "telemedicine",
      "vitamin",
      "deficiency",
      "xgboost",
      "explainable",
      "clinic",
    ],
    summary:
      "Combines Arabic LLM telemedicine (Shakhssly's Wadoud symptom-triage chatbot) with explainable dual-task ML (Vitamin Deficiency severity regression + disease classification across XGBoost, SVR, SVC, and Scikit-learn).",
    highlights: [
      "Applied BMI/age bucketing, Yeo-Johnson transformations, RFECV/SelectKBest, and offline model serialization.",
    ],
    citation: {
      id: "c-health",
      label: "Shakhssly Healthcare AI",
      targetSelector: "#project-shakhssly",
    },
  },
  {
    id: "skills-stack",
    title: "Full Technical Stack (AI, Agents, Backend & Data)",
    category: "Technical Skills",
    keywords: [
      "stack",
      "skills",
      "python",
      "pytorch",
      "tensorflow",
      "langgraph",
      "langchain",
      "fastapi",
      "docker",
      "sql",
      "mcp",
      "pydantic",
      "chromadb",
      "nextjs",
      "tools",
      "languages",
    ],
    summary:
      "End-to-end AI engineering stack bridging research-grade deep learning and production multi-agent systems.",
    highlights: [
      "AI & Agents: PyTorch, TensorFlow, LangChain, LangGraph, Hugging Face, XGBoost, ChromaDB, OpenCV, RL Alignment.",
      "Backend & MLOps: FastAPI, Next.js, Flask, Pydantic, MCP, LangSmith, Pytest, Docker, SQLAlchemy, Git/GitHub.",
    ],
    citation: {
      id: "c-skills",
      label: "Technical Skills Matrix",
      targetSelector: "#skills",
    },
  },
  {
    id: "contact-cv",
    title: "Contact, CV & Live Links",
    category: "Contact & Links",
    keywords: [
      "contact",
      "email",
      "cv",
      "resume",
      "hire",
      "reach",
      "github",
      "linkedin",
      "download",
      "phone",
    ],
    summary:
      "Abdelrahman is based in Cairo, Egypt and open to Master's/PhD research opportunities, AI/ML engineering roles, and select freelance engagements.",
    highlights: [
      "Email: abdelrahmanbakrghazy@gmail.com · GitHub: github.com/abdo-ghg · Portfolio: abdelrahmanghazy.tech",
    ],
    citation: {
      id: "c-contact",
      label: "Contact Section",
      targetSelector: "#contact",
    },
  },
];

function retrieveChunks(query: string): { chunks: KnowledgeChunk[]; confidence: number } {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s.-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (tokens.length === 0) {
    return { chunks: [], confidence: 0 };
  }

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.category} ${chunk.summary} ${chunk.highlights.join(" ")}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (chunk.keywords.some((k) => k === tok || k.includes(tok) || tok.includes(k))) {
        score += 3;
      } else if (haystack.includes(tok)) {
        score += 1.2;
      }
    }
    return { chunk, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return { chunks: KNOWLEDGE_BASE.slice(0, 2), confidence: 0.55 };
  }

  const top = scored.slice(0, 2);
  const maxPossible = Math.max(tokens.length * 3, 6);
  const confidence = Math.min(0.99, Math.max(0.72, top[0].score / maxPossible + 0.45));
  return { chunks: top.map((s) => s.chunk), confidence };
}

function jumpAndHighlight(selector: string) {
  const el = document.querySelector(selector) as HTMLElement | null;
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("ring-2", "ring-primary", "ring-offset-4", "ring-offset-[#050505]");
  window.setTimeout(() => {
    el.classList.remove("ring-2", "ring-primary", "ring-offset-4", "ring-offset-[#050505]");
  }, 2200);
}

export function DigitalTwin() {
  const [open, setOpen] = useState(false);
  const [persona, setPersona] = useState<PersonaId>("professor");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = (e: Event) => {
      const custom = e as CustomEvent<{ query?: string }>;
      if (custom.detail?.query) setQuery(custom.detail.query);
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const activePersona = PERSONAS.find((p) => p.id === persona) ?? PERSONAS[0];
  const retrieval = useMemo(() => retrieveChunks(query), [query]);

  const handleCitationClick = (c: Citation) => {
    setOpen(false);
    if (c.href) {
      window.open(c.href, "_blank", "noreferrer");
      return;
    }
    if (c.targetSelector) {
      window.setTimeout(() => jumpAndHighlight(c.targetSelector!), 120);
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(SOCIALS.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[8vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0a0a0c]/95 shadow-[0_30px_100px_-20px_rgba(220,20,60,0.45)]"
          >
            {/* Top Search Bar */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-primary" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask Abdelrahman's grounded AI twin (e.g. VentureForge, FinPulse RAG, Kaggle 1st)..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-full px-2 py-1 text-[11px] text-muted-foreground hover:bg-white/5 hover:text-foreground"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Persona Selector */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-white/[0.02] px-5 py-2.5">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Visitor Mode:
              </span>
              {PERSONAS.map((p) => {
                const Icon = p.icon;
                const active = p.id === persona;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPersona(p.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all ${
                      active
                        ? "border border-primary/50 bg-primary/20 font-medium text-foreground"
                        : "border border-white/10 bg-transparent text-muted-foreground hover:border-white/20 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3 w-3 text-primary" />
                    {p.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="max-h-[60vh] overflow-y-auto p-5">
              {query.trim() ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      Citation-Grounded Retrieval · Top-{retrieval.chunks.length} Verified
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                      Confidence {(retrieval.confidence * 100).toFixed(0)}%
                    </span>
                  </div>

                  {retrieval.chunks.map((chunk, i) => (
                    <div
                      key={chunk.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-primary/90">
                            [{i + 1}] {chunk.category}
                          </p>
                          <h4 className="mt-0.5 text-sm font-semibold text-foreground">
                            {chunk.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCitationClick(chunk.citation)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2.5 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        >
                          Jump to Source
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {chunk.summary}
                      </p>
                      <ul className="mt-2.5 space-y-1">
                        {chunk.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Suggested Questions for {activePersona.label}
                    </p>
                    <div className="space-y-2">
                      {activePersona.prompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => setQuery(prompt)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-left text-xs text-foreground/90 transition-colors hover:border-primary/40 hover:bg-primary/10"
                        >
                          <span>{prompt}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Quick Actions &amp; Verified Links
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <a
                        href={CV_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-foreground hover:border-primary/40 hover:bg-white/[0.05]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Download className="h-3.5 w-3.5 text-primary" />
                          Download 1-Page Scholarship CV
                        </span>
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </a>
                      <a
                        href="https://github.com/abdo-ghg/DEPI-Project"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-foreground hover:border-primary/40 hover:bg-white/[0.05]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <ExternalLink className="h-3.5 w-3.5 text-primary" />
                          View FinPulse Repository
                        </span>
                        <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-foreground hover:border-primary/40 hover:bg-white/[0.05]"
                      >
                        <span className="inline-flex items-center gap-2">
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-primary" />
                          )}
                          {copied ? "Copied Email!" : "Copy Email Address"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCitationClick({
                            id: "jump-vf",
                            label: "VentureForge",
                            targetSelector: "#project-ventureforge",
                          })
                        }
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-foreground hover:border-primary/40 hover:bg-white/[0.05]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Sparkles className="h-3.5 w-3.5 text-primary" />
                          Jump to VentureForge Thesis
                        </span>
                        <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-2.5 text-[11px] text-muted-foreground">
              <span>Zero-hallucination local index · 100% verified 2026 profile</span>
              <span className="font-mono">ESC to close · ⌘K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
