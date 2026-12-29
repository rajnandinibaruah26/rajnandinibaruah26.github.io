export interface PipelineNode {
  step: string;
  title: string;
  detail: string;
  tone: "blush" | "matcha";
}

export interface ProjectLink {
  label: string;
  url: string;
  primary: boolean;
}

export interface ProjectItem {
  id: string;
  shortName: string;
  category: string;
  highlight: string;
  title: string;
  summary: string;
  trace: string;
  metric: string;
  links: ProjectLink[];
  stack: string[];
  nodes: PipelineNode[];
}

export const PROFILE = {
  name: "Rajnandini Baruah",
  initials: "RB",
  location: "Jaipur, India",
  phone: "+91 7099033170",
  email: "rajnandinibaruah26@gmail.com",
  university: "Manipal University Jaipur",
  degree: "B.Tech in Computer and Communication Engineering ('28)",
  cgpa: "8.62 / 10",
  github: "https://github.com/rajnandinibaruah26",
  githubReposUrl: "https://github.com/rajnandinibaruah26?tab=repositories",
  publicRepoCount: 10,
  linkedin: "https://www.linkedin.com/in/rajnandini-baruah-5a65b8370/",
  copyrightId: "SW-2026025410",
};

export const MARQUEE_ITEMS = [
  { label: "FastAPI", tone: "blush" },
  { label: "LangGraph", tone: "matcha" },
  { label: "PostgreSQL + pgvector", tone: "stone" },
  { label: "Gemini API", tone: "blush" },
  { label: "OpenCV + MediaPipe", tone: "matcha" },
  { label: "PyTorch / XceptionNet", tone: "stone" },
  { label: "React + TypeScript", tone: "blush" },
  { label: "IBM Docling", tone: "matcha" },
  { label: "SQLGlot AST", tone: "stone" },
  { label: "Docker Compose", tone: "blush" },
  { label: "Langfuse Tracing", tone: "matcha" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "hybrid-rag",
    shortName: "Hybrid SQL + RAG",
    category: "AGENTIC RAG",
    highlight: "3-Way LangGraph Router",
    title: "Hybrid SQL + Document Assistant v2.0",
    summary:
      "Observable assistant routing queries across SQL, unstructured documents, or both—with SQLGlot read-only AST guards and 5-format receipt auditing against INR caps.",
    trace:
      'route("Audit travel_receipt.pdf vs INR cap") → hybrid [SQLGlot AST OK • Docling OK • Langfuse 142ms]',
    metric: "5 receipt formats • Read-only guard",
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/rajnandinibaruah26/hybrid-sql-rag#hybrid-sql--document-assistant-v20",
        primary: true,
      },
    ],
    stack: [
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "IBM Docling",
      "Gemini API",
      "SQLGlot",
      "Langfuse",
      "Docker Compose",
      "Pytest",
    ],
    nodes: [
      { step: "01 INGEST", title: "Query + Receipt", detail: ".pdf .png .jpg .jpeg .webp", tone: "blush" },
      { step: "02 ROUTE", title: "LangGraph Router", detail: "sql_only • doc_only • hybrid", tone: "matcha" },
      { step: "03 GUARD & RETRIEVE", title: "SQLGlot + pgvector", detail: "AST read-only + Docling RAG", tone: "blush" },
      { step: "04 AUDIT & TRACE", title: "Gemini + Langfuse", detail: "INR cap check & trace logs", tone: "matcha" },
    ],
  },
  {
    id: "resumexray",
    shortName: "ResumeXRay ATS",
    category: "FULL-STACK AI",
    highlight: "Live on Vercel",
    title: "ResumeXRay — AI Resume & ATS Analyzer",
    summary:
      "Streaming resume diagnostic platform combining exact and semantic JD matching, ATS layout/injection red-flag checks, PII redaction view, and evidence-locked bullet rewrites.",
    trace:
      "POST /api/v1/analyze/stream → PyMuPDF parsed • 0 prompt injections • PII redacted • SSE streaming",
    metric: "SSE Streaming • Evidence-locked",
    links: [
      { label: "Live Demo", url: "https://resumexray-psi.vercel.app", primary: true },
      { label: "GitHub", url: "https://github.com/rajnandinibaruah26/resumexray", primary: false },
    ],
    stack: ["FastAPI", "LangGraph", "Gemini API", "PyMuPDF", "React", "TypeScript", "Tailwind CSS"],
    nodes: [
      { step: "01 PARSE", title: "PyMuPDF Extractor", detail: "Layout & raw text check", tone: "blush" },
      { step: "02 SCREEN", title: "ATS & PII Guard", detail: "Red flags + PII redaction", tone: "matcha" },
      { step: "03 MATCH", title: "LangGraph Matcher", detail: "Exact + semantic JD score", tone: "blush" },
      { step: "04 STREAM", title: "Evidence Rewrites", detail: "/analyze/stream SSE UI", tone: "matcha" },
    ],
  },
  {
    id: "sign-lang",
    shortName: "Sign Language CV",
    category: "COMPUTER VISION",
    highlight: "100% Test Accuracy",
    title: "Real-Time Sign Language Alphabet Translator",
    summary:
      "Real-time ASL alphabet recognizer using 21 wrist-normalized hand landmarks, 1.2s stability hold timer, offline speech synthesis, and OBS Virtual Camera captions for live video calls.",
    trace:
      "HandLandmarker(21 pts) → StandardScaler + MLPClassifier (100% acc) → 1.2s hold → OBS Caption + pyttsx3",
    metric: "26 letters • 1.2s hold • Offline TTS",
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/rajnandinibaruah26/sign-language-translator#real-time-sign-language-alphabet-translator",
        primary: true,
      },
    ],
    stack: ["Python", "OpenCV", "MediaPipe Tasks", "MLPClassifier", "StandardScaler", "pyttsx3", "OBS Virtual Cam"],
    nodes: [
      { step: "01 CAPTURE", title: "OpenCV Webcam", detail: "Live frame stream", tone: "blush" },
      { step: "02 LANDMARKS", title: "MediaPipe Tasks", detail: "21 wrist-normalized pts", tone: "matcha" },
      { step: "03 CLASSIFY", title: "MLPClassifier", detail: "100% acc across 26 letters", tone: "blush" },
      { step: "04 OUTPUT", title: "OBS + pyttsx3", detail: "1.2s hold • Meet/Zoom/Teams", tone: "matcha" },
    ],
  },
  {
    id: "readme-gen",
    shortName: "README Generator",
    category: "COPYRIGHTED TOOL",
    highlight: "SW-2026025410",
    title: "AI-Powered GitHub README Generator",
    summary:
      "Government of India copyrighted developer tool connecting via GitHub OAuth to inspect repositories and export structured documentation in 4 ready-to-use formats.",
    trace:
      "GitHub OAuth(repo) → Flask Repo Inspector → Gemini Synthesis → Export [MD | HTML | TXT | PDF]",
    metric: "Gov. of India Copyright SW-2026025410",
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/rajnandinibaruah26/github-readme-generator",
        primary: true,
      },
    ],
    stack: ["Flask", "Gemini API", "GitHub OAuth", "Markdown", "HTML", "TXT", "PDF Export"],
    nodes: [
      { step: "01 AUTH", title: "GitHub OAuth", detail: "Secure repo access", tone: "blush" },
      { step: "02 INSPECT", title: "Flask Analyzer", detail: "Tree & metadata scan", tone: "matcha" },
      { step: "03 GENERATE", title: "Gemini Engine", detail: "Structured doc synthesis", tone: "blush" },
      { step: "04 EXPORT", title: "4-Format Output", detail: "MD • HTML • TXT • PDF", tone: "matcha" },
    ],
  },
];

export const RESEARCH_PAPERS = [
  {
    role: "Co-Author",
    venue: "IEEE ICICAIEECE 2027",
    title: "Explainable Spatio-Temporal CNN-LSTM for Deepfake Video Detection",
    pipeline: ["MTCNN", "XceptionNet", "LSTM", "Grad-CAM"],
    accuracy: "98.85%",
    aucLabel: "ROC-AUC",
    aucValue: "0.993",
    tone: "blush" as const,
  },
  {
    role: "Co-Author",
    venue: "IEEE ICICAIEECE 2027",
    title: "Blockchain-Assisted Multi-Modal Insider Threat Detection",
    pipeline: ["Multi-Modal Logs", "Risk-Adaptive ML", "Blockchain Audit"],
    accuracy: "97.0%",
    aucLabel: "AUC Score",
    aucValue: "0.96",
    tone: "matcha" as const,
  },
];

export const SKILL_CATEGORIES = ["All", "ML & CV", "RAG & LLMs", "Backend", "Frontend"] as const;

export const SKILLS_DATA = [
  { name: "Python", cat: "ML & CV" },
  { name: "PyTorch / CNN-LSTM", cat: "ML & CV" },
  { name: "OpenCV", cat: "ML & CV" },
  { name: "MediaPipe Tasks", cat: "ML & CV" },
  { name: "Scikit-Learn", cat: "ML & CV" },
  { name: "Grad-CAM", cat: "ML & CV" },
  { name: "LangGraph", cat: "RAG & LLMs" },
  { name: "Gemini API", cat: "RAG & LLMs" },
  { name: "IBM Docling", cat: "RAG & LLMs" },
  { name: "pgvector", cat: "RAG & LLMs" },
  { name: "Langfuse", cat: "RAG & LLMs" },
  { name: "FastAPI", cat: "Backend" },
  { name: "Flask", cat: "Backend" },
  { name: "PostgreSQL", cat: "Backend" },
  { name: "SQLGlot", cat: "Backend" },
  { name: "Docker Compose", cat: "Backend" },
  { name: "Pytest", cat: "Backend" },
  { name: "Next.js", cat: "Frontend" },
  { name: "React", cat: "Frontend" },
  { name: "TypeScript", cat: "Frontend" },
  { name: "Tailwind CSS", cat: "Frontend" },
];

export const COURSEWORK = [
  "DSA",
  "DAA",
  "AI / ML",
  "Deep Learning",
  "Cloud Computing",
  "Info Systems & Security",
  "Software Engineering",
  "Web Development",
  "Operating Systems",
  "Computer Networks",
  "RDBMS",
  "OOP",
];

export const LEADERSHIP_ROLES = [
  { title: "Sponsorships & Curation Head", org: "ACM Student Chapter", tone: "blush" as const },
  { title: "Senior Team Head", org: "Rotaract Club", tone: "matcha" as const },
  { title: "Finance & Registration Head", org: "Blood Donation Drive 2025", tone: "matcha" as const },
  { title: "Point of Contact", org: "Daan Utsav 2025", tone: "blush" as const },
];

export const CERTIFICATIONS = [
  { issuer: "HKUST", title: "Modeling Software Systems using UML", tone: "blush" as const },
  { issuer: "Illinois Tech", title: "Relational Database Implementation", tone: "matcha" as const },
  { issuer: "Univ. of Michigan", title: "Python Data Structures", tone: "blush" as const },
  { issuer: "Meta", title: "Introduction to Front-End Development", tone: "matcha" as const },
  { issuer: "EDUCBA", title: "Front-End Web Dev (HTML, CSS, JS)", tone: "blush" as const },
];
