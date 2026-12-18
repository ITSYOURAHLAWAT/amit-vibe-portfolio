export interface ProofStat {
  id: string;
  metric: string;
  secondaryMetric?: string;
  label: string;
  measurementNote: string;
  evidenceLabel?: string;
  evidenceHref?: string;
  isExternal?: boolean;
}

export interface CaseStudy {
  slug: "breathewise-ai" | "critic-ai" | "shopifyguard-rag";
  title: string;
  role: string;
  period: string;
  measurableResult: string;
  measurementNote: string;
  summary: string;
  contribution: string;
  stack: string[];
  screenshotPath: string | null;
  screenshotAlt: string;
  repoUrl: string;
  repoLabel?: string;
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

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  description: string;
  evidence: string;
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
  summary: string;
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
  role: "AI-First Developer & Full-Stack Builder",
  headline: "AI-First Developer. Building products from idea to production.",
  location: "Delhi-NCR / Gurugram, India",
  availability: "Open to AI-First Developer & Full-Stack AI Roles",
  valueProposition:
    "I combine AI-assisted development, full-stack engineering and evaluation-driven workflows to turn ideas into reliable, deployable applications.",
  siteUrl: "https://amit-vibe-portfolio.vercel.app",
  email: "ahlawatamit969@gmail.com",
  portraitUrl: "/images/amit-portrait.jpg" as string | null,
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/ITSYOURAHLAWAT",
  linkedinUrl: "https://www.linkedin.com/in/amit-ahlawat",
};

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Workflow", href: "/#workflow" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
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
    id: "shopifyguard-faithfulness",
    metric: "100% context recall · 63/63 tests passing",
    secondaryMetric: "Overall eval score: 88.0%",
    label: "ShopifyGuard-RAG Evals",
    measurementNote:
      "Measured across a 63-case automated RAG evaluation suite checking context recall and grounded policy answers (88.0% overall eval score).",
    evidenceLabel: "Read RAG case study",
    evidenceHref: "/work/shopifyguard-rag",
  },
  {
    id: "genai-exchange",
    metric: "Rank #7",
    label: "Google GenAI Exchange 2.0",
    measurementNote: "Official hackathon ranking in Google GenAI Exchange 2.0.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "breathewise-ai",
    title: "BreatheWise AI",
    role: "Sole AI & Full-Stack Engineer",
    period: "Competition Build · Live",
    measurableResult: "Rank #63 / 54,662 global participants",
    measurementNote:
      "Tracked on the competition leaderboard; climbed from #183 to #63 after latency and prompt refinements.",
    summary:
      "Intelligent respiratory wellness and air-quality companion engineered with Next.js, TypeScript, and Google Gemini for low-latency guidance.",
    contribution:
      "Owned end-to-end build: engineered the Next.js App Router frontend in TypeScript, designed structured Google Gemini prompts, and iterated output schemas and latency to climb from #183 to #63.",
    stack: ["Next.js", "TypeScript", "Google Gemini", "Tailwind CSS", "Vercel"],
    screenshotPath: null,
    screenshotAlt: "BreatheWise AI web application interface",
    repoUrl: "https://github.com/ITSYOURAHLAWAT/BreatheWise-AI",
    repoLabel: "GitHub Repo",
    liveUrl: "https://breathewise-ai-five.vercel.app",
    problem:
      "Users checking air-quality indices often receive raw pollutant numbers without actionable, personalized respiratory guidance delivered fast enough for daily mobile use.",
    approach:
      "Built a Next.js App Router interface paired with low-latency Google Gemini inference, structuring prompts to translate air-quality inputs into concise, context-aware recommendations.",
    architectureSteps: [
      {
        step: "01. Client Input",
        detail: "Next.js App Router UI collects location/air-quality context.",
      },
      {
        step: "02. Inference Layer",
        detail: "Google Gemini processes structured health-guidance prompts.",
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
    slug: "critic-ai",
    title: "CriticAI",
    role: "Creator & AI Engineer",
    period: "Multi-Agent Review",
    measurableResult: "Dual-agent consensus loop + Pydantic schemas",
    measurementNote:
      "Analyzes code syntax, logic flaws, and security vulnerabilities using AST parsing and dual-agent (generator vs. critic) consensus.",
    summary:
      "Multi-agent code and content review system using AST parsing, dual-agent consensus loops, and strict Pydantic validation.",
    contribution:
      "Architected and built the multi-step reasoning agent: implemented Python AST syntax parsing, the generator-vs-critic consensus loop, and strict Pydantic schemas for structured refactoring output.",
    stack: [
      "Python",
      "Claude / GPT-4",
      "Multi-Agent Architecture",
      "AST Parsing",
      "Pydantic",
    ],
    screenshotPath: null,
    screenshotAlt: "CriticAI multi-agent code and content review interface",
    repoUrl: "https://github.com/ITSYOURAHLAWAT/CriticAI",
    repoLabel: "GitHub Repo",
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
        detail:
          "Generator and critic agents cross-check logic and security flaws.",
      },
      {
        step: "03. Pydantic Validation",
        detail:
          "Enforces structured schemas for actionable refactoring output.",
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
    contribution:
      "Built the evaluation-first RAG pipeline and Streamlit storefront concierge: implemented policy chunking, context-grounding guardrails, and the 63-case automated evaluation suite.",
    stack: ["Python", "RAG", "Streamlit", "LLM Evals", "Guardrails"],
    screenshotPath: null,
    screenshotAlt: "ShopifyGuard-RAG storefront concierge and evaluation view",
    repoUrl: "https://github.com/ITSYOURAHLAWAT",
    repoLabel: "GitHub Profile",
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
        detail:
          "Retrieves top-k policy spans with strict context-grounding constraints.",
      },
      {
        step: "03. Guardrail & Eval Gate",
        detail:
          "Verifies context recall and overall eval score across 63 automated tests.",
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
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "define",
    step: "01",
    title: "Define Requirements",
    description:
      "Lock down user flows, strict output schemas, latency budgets, and failure boundaries before prompting.",
    evidence:
      "Defined strict policy abstention rules in ShopifyGuard-RAG and review schemas in CriticAI.",
  },
  {
    id: "implement",
    step: "02",
    title: "AI-Assisted Implementation",
    description:
      "Accelerate full-stack scaffolding, UI components, and API integrations using Cursor, GitHub Copilot, Claude, GPT-4 / Codex, and Google Gemini.",
    evidence:
      "Built BreatheWise AI (Next.js, TypeScript, Gemini) and FastAPI tool-calling services at Soul AI.",
  },
  {
    id: "review",
    step: "03",
    title: "Human Code Review",
    description:
      "Audit generated logic for clean architecture boundaries, type safety, security flaws, and schema integrity.",
    evidence:
      "Reinforced via CriticAI's AST syntax parsing and dual-agent generator-vs-critic review loop.",
  },
  {
    id: "evaluate",
    step: "04",
    title: "Testing & Evaluation",
    description:
      "Gate outputs with automated evaluation suites, A/B prompt benchmarks, and strict Pydantic or TypeScript checks.",
    evidence:
      "Verified 63/63 passing tests with 100% context recall (88.0% overall score) in ShopifyGuard-RAG.",
  },
  {
    id: "deploy",
    step: "05",
    title: "Deployment",
    description:
      "Ship cleanly to production via Vercel, FastAPI microservices, Streamlit, and Docker with clear environment boundaries.",
    evidence:
      "Deployed BreatheWise AI live on Vercel and production RAG/agent workflows across Soul AI and BCG.",
  },
  {
    id: "iterate",
    step: "06",
    title: "Iteration",
    description:
      "Measure real latency, accuracy, and leaderboard signals to tighten prompts, payloads, and retrieval chunks.",
    evidence:
      "Iterated BreatheWise AI from Rank #183 to #63 out of 54,662 global participants.",
  },
];

export const WORKFLOW_DISTINCTION = {
  heading: "Generating Code vs. Engineering Production Software",
  promptingSummary:
    "Single-pass LLM code generation produces plausible snippets quickly, but often introduces silent type drift, loose schemas, ungrounded claims, and brittle edge-case behavior.",
  engineeringSummary:
    "AI-first engineering pairs rapid AI-assisted synthesis with deterministic contracts (TypeScript, Pydantic), automated evaluation gates, human architectural review, and measurable production verification.",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "soul-ai",
    organization: "Soul AI",
    role: "AI Prompt & Agent Engineer",
    period: "Jun 2025 – Present",
    highlights: [
      "Designed and optimized multi-step reasoning prompts and agentic workflows across Claude and GPT-4, improving response accuracy and contextual fidelity by 35%.",
      "Architected reusable prompt frameworks, system templates, and evaluation guardrails to standardize autonomous AI agent deployments across domain applications.",
      "Integrated tool-using function calling into backend FastAPI microservices to query internal databases, parse dynamic schemas, and trigger external webhooks.",
      "Conducted systematic prompt benchmarking and latency optimization with automated A/B testing suites to reduce hallucinations and enforce structured JSON outputs.",
    ],
  },
  {
    id: "college-tips",
    organization: "College Tips.in",
    role: "AI Development Intern",
    period: "May 2025 – Jun 2025",
    highlights: [
      "Prototyped task-based AI content generators and automated workflows leveraging ChatGPT and Google Gemini APIs.",
      "Conducted comparative latency, payload, and cost analyses across LLM architectures to identify optimal models for production workloads.",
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
      "Developed an end-to-end intelligent document extraction pipeline using NLP and LLMs to parse, validate, and structure complex financial files.",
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
    id: "ai-coding-workflows",
    category: "AI Coding & Agent Workflows",
    summary: "Daily AI coding tools and multi-step agent architectures used to ship faster with control.",
    skills: [
      "Cursor",
      "GitHub Copilot",
      "Claude 3.5 Sonnet / Opus",
      "OpenAI GPT-4 / Codex",
      "Multi-Agent Workflows",
      "Multi-Step Reasoning",
      "Prompt Libraries & Templates",
    ],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
    ],
  },
  {
    id: "fullstack-engineering",
    category: "Full-Stack Engineering",
    summary: "Type-safe web interfaces, asynchronous Python APIs, and production-ready backends.",
    skills: [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "RESTful APIs",
      "AsyncIO",
      "Streamlit",
    ],
    relatedWork: [
      { title: "BreatheWise AI", slug: "breathewise-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
  {
    id: "llm-orchestration",
    category: "LLM Integration & Orchestration",
    summary: "Grounded retrieval pipelines, tool calling, and structured model routing across providers.",
    skills: [
      "Google Gemini",
      "Anthropic API",
      "Grounded RAG Pipelines",
      "LangChain",
      "Function Calling",
      "Pinecone / Chroma",
      "Semantic & Hybrid Search",
    ],
    relatedWork: [
      { title: "BreatheWise AI", slug: "breathewise-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
  {
    id: "testing-evals-deploy",
    category: "Testing, Evaluation & Deployment",
    summary: "Automated evaluation suites, schema guardrails, data layers, and cloud deployment.",
    skills: [
      "Automated LLM Evals",
      "Context Recall Evals",
      "A/B Prompt Benchmarking",
      "Evaluation Guardrails",
      "Pydantic Schemas",
      "AST Parsing",
      "PostgreSQL / SQL",
      "Docker / Vercel / Linux",
    ],
    relatedWork: [
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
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
    description: "3 featured case studies with verified metrics",
    response: CASE_STUDIES.map(
      (study) =>
        `• ${study.title} (${study.role}) — ${study.measurableResult} [/work/${study.slug}]`
    ).join("\n"),
  },
  {
    command: "workflow",
    description: "6-stage AI-first engineering loop",
    response: WORKFLOW_STAGES.map(
      (stage) => `${stage.step}. ${stage.title} — ${stage.description}`
    ).join("\n"),
  },
  {
    command: "experience",
    description: "Professional experience & education",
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
