export interface ProofStat {
  id: string;
  metric: string;
  secondaryMetric?: string;
  label: string;
  measurementNote: string;
  evidenceLabel: string;
  evidenceHref: string;
  isExternal?: boolean;
}

export interface CaseStudy {
  slug: "breathewise-ai" | "shopifyguard-rag" | "critic-ai";
  title: string;
  role: string;
  period: string;
  measurableResult: string;
  measurementNote: string;
  summary: string;
  stack: string[];
  screenshotPath: string | null; // TODO: Add real screenshot/GIF under public/images/work/
  screenshotAlt: string;
  repoUrl: string;
  liveUrl?: string;
  problem: string;
  approach: string;
  architectureSteps: {
    step: string;
    detail: string;
  }[];
  results: string[];
  learnings: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  certifications: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
  relatedWork: {
    title: string;
    slug: CaseStudy["slug"];
  }[];
}

export interface TerminalFactEntry {
  command: string;
  description: string;
  response: string;
}

export const SITE_CONFIG = {
  name: "Amit Ahlawat",
  role: "AI Engineer & Evaluation Specialist",
  location: "Delhi-NCR / Gurugram, India",
  availability: "Open to AI Engineer & GenAI Roles (2026–27)",
  valueProposition:
    "I build grounded RAG pipelines, stateful multi-agent systems, and evaluation harnesses that turn unreliable LLM prototypes into measurable production software.",
  // TODO: Replace with your production domain before deploying to Vercel
  siteUrl: "https://amitahlawat.dev",
  email: "ahlawatamit969@gmail.com",
  // TODO: Place your portrait at public/images/amit-portrait.jpg and set portraitUrl to "/images/amit-portrait.jpg"
  portraitUrl: null as string | null,
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/ITSYOURAHLAWAT",
  linkedinUrl: "https://www.linkedin.com/in/amit-ahlawat-429144279",
};

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Terminal", href: "/#terminal" },
  { label: "Contact", href: "/#contact" },
];

export const PROOF_STATS: ProofStat[] = [
  {
    id: "breathewise-rank",
    metric: "Rank #63 / 54,662",
    label: "BreatheWise AI",
    measurementNote:
      "Measured on the global competition leaderboard across 54,662 participants; iterated from #183 to #63.",
    evidenceLabel: "View live app & case study",
    evidenceHref: "/work/breathewise-ai",
  },
  {
    id: "genai-exchange",
    metric: "Rank #7",
    label: "Google GenAI Exchange 2.0",
    measurementNote:
      "Official hackathon ranking in Google GenAI Exchange 2.0.",
    // TODO: Replace with official Google GenAI Exchange 2.0 certificate or leaderboard URL if public
    evidenceLabel: "View GitHub profile",
    evidenceHref: "https://github.com/ITSYOURAHLAWAT",
    isExternal: true,
  },
  {
    id: "shopifyguard-faithfulness",
    metric: "100% context recall · 63/63 tests passing",
    secondaryMetric: "Overall eval score: 88.0%",
    label: "ShopifyGuard-RAG Evals",
    measurementNote:
      "Measured across a 63-case automated RAG evaluation suite checking context recall and grounded policy answers (88.0% overall eval score).",
    evidenceLabel: "Read RAG case study",
    evidenceHref: "/work/shopifyguard-rag",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "breathewise-ai",
    title: "BreatheWise AI",
    role: "Sole AI & Full-Stack Engineer",
    period: "Competition Build",
    measurableResult: "Rank #63 / 54,662 global participants",
    measurementNote:
      "Tracked on the competition leaderboard; climbed from #183 to #63 after latency and prompt refinements.",
    summary:
      "Intelligent respiratory wellness and air-quality companion engineered with Next.js and Gemini 3.8 Flash for low-latency guidance.",
    // TODO: Confirm exact Gemini model version used in BreatheWise AI ("Gemini 3.8 Flash")
    stack: ["Next.js", "Gemini 3.8 Flash", "TypeScript", "Tailwind CSS", "Vercel"],
    // TODO: Add screenshot or GIF at public/images/work/breathewise-ai.png
    screenshotPath: null,
    screenshotAlt: "BreatheWise AI web application interface",
    repoUrl: "https://github.com/ITSYOURAHLAWAT/BreatheWise-AI",
    liveUrl: "https://breathewise-ai-five.vercel.app",
    problem:
      "Users checking air-quality indices often receive raw pollutant numbers without actionable, personalized respiratory guidance delivered fast enough for daily mobile use.",
    approach:
      "Built a Next.js App Router interface paired with low-latency Gemini 3.8 Flash inference, structuring prompts to translate air-quality inputs into concise, context-aware recommendations.",
    architectureSteps: [
      {
        step: "01. Client Input",
        detail: "Next.js App Router UI collects location/air-quality context.",
      },
      {
        step: "02. Inference Layer",
        detail: "Gemini 3.8 Flash processes structured health-guidance prompts.",
      },
      {
        step: "03. Edge Delivery",
        detail: "Deployed on Vercel with fast response streaming.",
      },
    ],
    results: [
      "Climbed from Rank #183 to Rank #63 out of 54,662 global participants.",
      "Shipped live production deployment at breathewise-ai-five.vercel.app.",
    ],
    learnings: [
      "Tightening output schemas and reducing prompt verbosity improved both perceived latency and leaderboard scoring.",
      "Rapid iteration cycles worked best when paired with fixed regression checks on edge-case inputs.",
    ],
  },
  {
    slug: "shopifyguard-rag",
    title: "ShopifyGuard-RAG",
    role: "AI & Evaluation Engineer",
    period: "RAG Microservice",
    measurableResult: "100% context recall · 63/63 tests passing",
    measurementNote:
      "Measured via automated 63-case RAG evaluation suite: 100% context recall, 88.0% overall eval score, 63/63 passing tests.",
    summary:
      "Grounded e-commerce policy RAG microservice and Streamlit storefront concierge engineered to reduce hallucinations on return, shipping, and refund policies.",
    stack: ["Python", "RAG", "Streamlit", "LLM Evals", "Guardrails"],
    // TODO: Add screenshot or GIF at public/images/work/shopifyguard-rag.png
    screenshotPath: null,
    screenshotAlt: "ShopifyGuard-RAG storefront concierge and evaluation view",
    // TODO: Update with direct ShopifyGuard-RAG repository URL once public
    repoUrl: "https://github.com/ITSYOURAHLAWAT",
    problem:
      "Generic storefront chatbots frequently invent return windows or refund exceptions when policy documents are ambiguous or missing, creating direct support and compliance risk.",
    approach:
      "Designed an evaluation-first RAG pipeline that enforces strict context-grounded retrieval and source-span checks before returning any policy answer in the Streamlit concierge UI.",
    architectureSteps: [
      {
        step: "01. Policy Ingestion",
        detail: "Chunks store return, shipping, and refund documents with metadata.",
      },
      {
        step: "02. Grounded Retrieval",
        detail: "Retrieves top-k policy spans with strict context-grounding constraints.",
      },
      {
        step: "03. Guardrail & Eval Gate",
        detail: "Verifies context recall and overall eval score across 63 automated tests.",
      },
    ],
    results: [
      "Achieved 100% context recall and 88.0% overall eval score across the 63-case evaluation suite.",
      "63/63 automated tests passing.",
    ],
    learnings: [
      "Writing the evaluation harness before tuning retrieval chunking prevented silent regressions.",
      "Explicit abstention rules for out-of-scope policy questions are essential for zero-hallucination guarantees.",
    ],
  },
  {
    slug: "critic-ai",
    title: "CriticAI",
    role: "Creator & AI Engineer",
    period: "Multi-Agent Review",
    measurableResult: "Dual-agent consensus loop + Pydantic schemas",
    measurementNote:
      "Analyzes code syntax, logic flaws, and security vulnerabilities using AST parsing and dual-agent (generator vs. critic) consensus.",
    summary:
      "Multi-agent code and content review system using AST parsing, dual-agent consensus loops, and strict Pydantic validation.",
    stack: [
      "Python",
      "Claude / GPT-4",
      "Multi-Agent Architecture",
      "AST Parsing",
      "Pydantic",
    ],
    // TODO: Add screenshot or GIF at public/images/work/critic-ai.png
    screenshotPath: null,
    screenshotAlt: "CriticAI multi-agent code and content review interface",
    repoUrl: "https://github.com/ITSYOURAHLAWAT/CriticAI",
    problem:
      "Ad-hoc manual review of code and LLM outputs misses subtle syntax issues, logic flaws, security vulnerabilities, and clean-architecture violations.",
    approach:
      "Architected an automated multi-step reasoning review agent combining AST parsing with a dual-agent consensus loop (generator vs. critic) validated by strict Pydantic schemas.",
    architectureSteps: [
      {
        step: "01. AST & Context Parsing",
        detail: "Parses source code syntax and structural context.",
      },
      {
        step: "02. Dual-Agent Consensus",
        detail: "Generator and critic agents cross-check logic and security flaws.",
      },
      {
        step: "03. Pydantic Validation",
        detail: "Enforces structured schemas for actionable refactoring output.",
      },
    ],
    results: [
      "Standardized multi-step code syntax, security, and architecture review.",
      "Enforced structured review outputs using strict Pydantic schemas.",
    ],
    learnings: [
      "Separating generation from critique in a dual-agent loop catches edge-case logic flaws missed by single-pass reviews.",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "soul-ai",
    organization: "Soul AI",
    role: "AI Prompt & Agent Engineer",
    period: "Jun 2025 – Present",
    highlights: [
      "Designed multi-step reasoning prompts and agentic workflows across Claude and GPT-4, improving response accuracy and contextual fidelity by 35%.",
      "Integrated tool-using function calling into FastAPI microservices to query internal databases, parse dynamic schemas, and trigger webhooks.",
      "Conducted prompt benchmarking and latency optimization with automated A/B testing suites to enforce structured JSON outputs.",
    ],
  },
  {
    id: "outlier-ai",
    organization: "Outlier.ai",
    role: "AI Technical Evaluator",
    period: "2025 – Present",
    highlights: [
      "Rank and compare model outputs across coding, reasoning, and instruction-following benchmarks.",
      "Author structured RLHF preference annotations and technical rationales to guide alignment.",
      "Identify edge-case reasoning failures and factual inconsistencies against evaluation rubrics.",
    ],
  },
  {
    id: "college-tips",
    organization: "College Tips.in",
    role: "AI Development Intern",
    period: "May 2025 – Jun 2025",
    highlights: [
      "Prototyped task-based AI content generators and automated workflows leveraging ChatGPT and Google Gemini APIs.",
      "Conducted comparative latency, payload, and cost analyses across LLM architectures for production workloads.",
    ],
  },
  {
    id: "bcg",
    organization: "Boston Consulting Group (BCG)",
    role: "Gen AI Developer",
    period: "Oct 2024 – Jan 2025",
    highlights: [
      "Built a production-ready financial query assistant using GPT-4 and RAG architecture, cutting client response turnaround time by 60%.",
      "Engineered an autonomous AI email responder handling 500+ daily inquiries with 92% sentiment and intent classification accuracy.",
      "Integrated Pinecone vector databases with hybrid search for low-latency semantic retrieval across enterprise document repositories.",
    ],
  },
];

export const EDUCATION: EducationItem = {
  institution: "Maharshi Dayanand University",
  degree: "B.Tech in Electronics & Communication Engineering (ECE)",
  period: "2021 – 2025",
  certifications: [
    "Prompt Design in Vertex AI (Google Cloud)",
    "Build Real World AI Applications with Gemini and Imagen (Google)",
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "agents-rag",
    category: "Agents, RAG & LLM APIs",
    skills: [
      "Grounded RAG Pipelines",
      "LangChain",
      "ChromaDB / Pinecone",
      "Gemini API",
      "Claude / GPT-4",
      "Function Calling",
      // TODO: Link supporting repos for LangGraph and MCP if applicable
      "LangGraph",
      "MCP",
    ],
    relatedWork: [
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
  {
    id: "evals-safety",
    category: "LLM Evaluation & Alignment",
    skills: [
      "RLHF",
      "Red Teaming",
      "Evaluation Guardrails",
      "Context Recall Evals",
      "A/B Prompt Benchmarking",
      "Pydantic Schemas",
    ],
    relatedWork: [
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
  {
    id: "fullstack-cloud",
    category: "Full-Stack & Deployment",
    skills: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Streamlit",
      "PostgreSQL / SQL",
      "Docker / Vercel",
    ],
    relatedWork: [
      { title: "BreatheWise AI", slug: "breathewise-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
];

export const TERMINAL_FACTS: TerminalFactEntry[] = [
  {
    command: "whoami",
    description: "Identity, role, education, and availability",
    response: `${SITE_CONFIG.name} — ${SITE_CONFIG.role} (${SITE_CONFIG.location}).\nEducation: ${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period}).\nStatus: ${SITE_CONFIG.availability}.`,
  },
  {
    command: "projects",
    description: "3 selected case studies with verified metrics",
    response: CASE_STUDIES.map(
      (study) =>
        `• ${study.title} (${study.role}) — ${study.measurableResult} [/${study.slug}]`
    ).join("\n"),
  },
  {
    command: "experience",
    description: "AI evaluation & prompt engineering roles + education",
    response: [
      ...EXPERIENCE.map(
        (item) => `• ${item.organization} — ${item.role} (${item.period})`
      ),
      `• Education — ${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period})`,
    ].join("\n"),
  },
  {
    command: "skills",
    description: "Grouped capabilities tied to shipped work",
    response: SKILL_GROUPS.map(
      (group) => `• ${group.category}: ${group.skills.join(", ")}`
    ).join("\n"),
  },
  {
    command: "contact",
    description: "Direct email, GitHub, LinkedIn, and resume",
    response: [
      `Email:    ${SITE_CONFIG.email}`,
      `GitHub:   ${SITE_CONFIG.githubUrl}`,
      `LinkedIn: ${SITE_CONFIG.linkedinUrl}`,
      `Resume:   ${SITE_CONFIG.resumeUrl}`,
    ].join("\n"),
  },
];
