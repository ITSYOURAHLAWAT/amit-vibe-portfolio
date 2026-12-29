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

export interface CaseStudyDeepDive {
  problemSolved: string;
  reviewAndDebate: string;
  disagreementAndJudging: string;
  platformCapabilities: string;
  architectureAndTech: string;
}

export interface CaseStudy {
  slug: "critic-ai" | "breathewise-ai" | "shopifyguard-rag";
  title: string;
  shortTitle?: string;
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
  demoUrl?: string;
  demoLabel?: string;
  problem: string;
  approach: string;
  architectureSteps: {
    step: string;
    detail: string;
  }[];
  deepDive?: CaseStudyDeepDive;
  results: string[];
  learnings: string[];
}

export interface AiEngineeringStage {
  step: string;
  title: string;
  detail: string;
}

export interface AiAssistedEngineeringCaseStudy {
  title: string;
  subtitle: string;
  projectName: string;
  externalAgents: string[];
  distinction: {
    productRole: string;
    externalAgentRole: string;
    ownershipNote: string;
  };
  myResponsibilities: string[];
  agentContributions: string[];
  performanceMetric: {
    label: string;
    before: string;
    after: string;
    note: string;
  };
  debuggingExample: {
    title: string;
    symptom: string;
    rootCause: string;
    resolution: string;
  };
  stages: AiEngineeringStage[];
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
  role: "AI Engineer & AI-First Software Developer",
  headline: "AI Engineer & AI-First Software Developer",
  location: "Delhi-NCR / Gurugram, India",
  availability: "Open to AI Engineer, AI Agent Engineer & AI Developer Roles",
  valueProposition:
    "Building, reviewing, and shipping production-ready applications using AI coding agents, modern full-stack technologies, and agentic AI systems.",
  siteUrl: "https://amit-vibe-portfolio.vercel.app",
  email: "ahlawatamit969@gmail.com",
  portraitUrl: "/images/amit-portrait.jpg" as string | null,
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/ITSYOURAHLAWAT",
  linkedinUrl: "https://www.linkedin.com/in/amit-ahlawat",
};

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "AI Case Study", href: "/#ai-assisted-engineering" },
  { label: "Workflow", href: "/#workflow" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Terminal", href: "/#terminal" },
  { label: "Contact", href: "/#contact" },
];

export const PROOF_STATS: ProofStat[] = [
  {
    id: "criticai-bundle",
    metric: "~1.18 MB → 474 KB",
    secondaryMetric: "3 AI Reviewers + Final Judge",
    label: "CriticAI Multi-Agent Platform",
    measurementNote:
      "Initial JavaScript bundle reduced from ~1.18 MB to 474 KB during the AI-assisted upgrade; includes a live no-API-key Debate demo.",
    evidenceLabel: "Open CriticAI case study",
    evidenceHref: "/work/critic-ai",
  },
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
    slug: "critic-ai",
    title: "CriticAI – Multi-Agent LLM Evaluation & Red-Teaming Platform",
    shortTitle: "CriticAI",
    role: "Creator & AI Engineer",
    period: "Primary Featured Project · Live",
    measurableResult:
      "3 AI Reviewers + Conditional Debate + Final Judge · JS bundle ~1.18 MB → 474 KB",
    measurementNote:
      "Three AI reviewers independently evaluate and score a submission, measure disagreement, re-debate when needed, and feed a final judge scorecard; initial JS bundle reduced from ~1.18 MB to 474 KB.",
    summary:
      "CriticAI is a multi-agent LLM evaluation and red-teaming platform. Three AI reviewers independently evaluate and score a submission. Their disagreement is measured, and they debate again when needed. A final judge produces a consolidated scorecard. The platform also includes RAG evaluation, prompt optimization, and red-teaming.",
    contribution:
      "Architected the multi-agent evaluation system (React, FastAPI, LangGraph, Gemini, Groq) and directed Codex & Antigravity coding agents through phased upgrades—planning requirements, reviewing generated UI/code, debugging layout regressions locally, and approving changes before GitHub push.",
    stack: ["React", "FastAPI", "LangGraph", "Gemini", "Groq"],
    screenshotPath: null,
    screenshotAlt:
      "CriticAI Multi-Agent LLM Evaluation and Red-Teaming Platform",
    repoUrl: "https://github.com/ITSYOURAHLAWAT/CriticAI",
    repoLabel: "GitHub",
    liveUrl: "https://critic-ai-application.vercel.app/",
    demoUrl: "https://critic-ai-application.vercel.app/demo/debate",
    demoLabel: "Try Demo (No API Key)",
    problem:
      "Single-pass LLM evaluations often hide disagreement across criteria and miss subtle logic, grounding, or safety gaps—making it hard to trust automated scores without structured multi-reviewer deliberation, RAG checks, prompt optimization, and red-teaming.",
    approach:
      "Built a LangGraph-orchestrated multi-agent evaluation workflow backed by FastAPI, React, Gemini, and Groq where three AI reviewers evaluate and score independently, disagreement triggers targeted re-debate when needed, and a final judge synthesizes a consolidated scorecard alongside RAG evaluation, prompt optimization, and red-teaming.",
    architectureSteps: [
      {
        step: "01. Independent AI Reviewers",
        detail:
          "Three AI reviewers independently evaluate and score a submission before seeing each other's conclusions.",
      },
      {
        step: "02. Disagreement & Debate",
        detail:
          "Disagreement across reviewer scores is measured; when variance warrants it, reviewers debate again.",
      },
      {
        step: "03. Final Judge & Eval Suite",
        detail:
          "A final judge produces a consolidated scorecard alongside RAG evaluation, prompt optimization, and red-teaming.",
      },
    ],
    deepDive: {
      problemSolved:
        "Relying on a single LLM prompt to evaluate complex responses produces brittle scores and masks ambiguity. Teams need a transparent workflow that surfaces reviewer disagreement, tests retrieval grounding, hardens prompts, and probes failure modes before shipping.",
      reviewAndDebate:
        "Three AI reviewers independently inspect and score the submitted content first so initial judgments are unanchored. When reviewer scores diverge beyond acceptable agreement, the workflow routes them into another debate round to examine conflicting reasoning.",
      disagreementAndJudging:
        "After independent scoring and any disagreement-triggered debate rounds, CriticAI measures reviewer alignment and passes the structured critiques to a final judge agent, which synthesizes a consolidated scorecard with rationale.",
      platformCapabilities:
        "Beyond the multi-agent debate workflow, CriticAI includes dedicated modules for RAG evaluation, prompt optimization, and adversarial red-teaming—accessible both in the full app and via the no-API-key Debate demo.",
      architectureAndTech:
        "Frontend built in React (upgraded with top-nav native scrolling, 3D debate visualization, and initial JS bundle reduced from ~1.18 MB to 474 KB) connected to a FastAPI backend orchestrating LangGraph multi-agent workflows across Gemini and Groq models.",
    },
    results: [
      "Shipped live production web app at critic-ai-application.vercel.app with a zero-API-key Debate demo (/demo/debate).",
      "Reduced initial JavaScript bundle from approximately 1.18 MB to 474 KB while securing admin endpoints and adding 3D debate visualization.",
    ],
    learnings: [
      "Separating independent evaluation from disagreement-triggered debate prevents premature consensus.",
      "AI-assisted upgrades require hands-on local testing—such as catching leftover body overflow: hidden CSS that broke scrolling after replacing the sidebar with a top navbar.",
    ],
  },
  {
    slug: "breathewise-ai",
    title: "BreatheWise AI",
    shortTitle: "BreatheWise AI",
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
    repoLabel: "GitHub",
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
    slug: "shopifyguard-rag",
    title: "ShopifyGuard-RAG",
    shortTitle: "ShopifyGuard-RAG",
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
        detail:
          "Chunks store return, shipping, and refund documents with metadata.",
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

export const AI_ENGINEERING_CASE_STUDY: AiAssistedEngineeringCaseStudy = {
  title: "Upgrading CriticAI with Codex & Antigravity",
  subtitle:
    "How I directed external AI coding agents to ship security, 3D visualization, bundle optimization, and layout bug fixes—while keeping full engineering ownership.",
  projectName: "CriticAI – Multi-Agent LLM Evaluation & Red-Teaming Platform",
  externalAgents: ["Codex", "Antigravity"],
  distinction: {
    productRole:
      "The three AI reviewers inside CriticAI are part of the product itself—evaluating submissions, measuring disagreement, and debating before a final judge scores the output.",
    externalAgentRole:
      "Codex and Antigravity were external AI coding agents used during development to implement upgrades, optimize the bundle, and help trace layout bugs.",
    ownershipNote:
      "I did not manually write every line of code, nor did I hand off control blindly: I set the architecture and phases, broke work into scoped agent tasks, reviewed every diff, tested locally, and approved changes before pushing to GitHub.",
  },
  myResponsibilities: [
    "Defined the project direction and implementation phases.",
    "Broke requirements into scoped tasks for the coding agents.",
    "Tested every change locally on localhost.",
    "Reviewed the generated UI and code implementation.",
    "Approved changes before pushing them to GitHub.",
  ],
  agentContributions: [
    "Secured admin endpoints.",
    "Implemented a 3D debate visualization.",
    "Improved the UI and navigation structure.",
    "Optimized initial loading performance.",
  ],
  performanceMetric: {
    label: "Initial JavaScript Bundle Optimization",
    before: "~1.18 MB",
    after: "474 KB",
    note: "Measured before and after loading performance optimization during the CriticAI upgrade.",
  },
  debuggingExample: {
    title: "Fixing Broken Page Scrolling After Top-Navbar Migration",
    symptom:
      "After replacing the old sidebar layout with a top navigation bar, pages stopped scrolling and the lower content of the Debate page became inaccessible.",
    rootCause:
      "Leftover CSS from the previous sidebar layout had left overflow: hidden applied to the body element.",
    resolution:
      "Directed the coding agent to trace the layout styles, switched the container back to native page scrolling, and verified locally that full-page scrolling worked and sticky sections continued behaving properly.",
  },
  stages: [
    {
      step: "01",
      title: "Requirement and task planning",
      detail:
        "Defined upgrade phases, security boundaries, bundle optimization targets, and scoped prompts for Codex and Antigravity.",
    },
    {
      step: "02",
      title: "AI agent implementation",
      detail:
        "Assigned focused tasks to Codex and Antigravity: securing admin endpoints, building the 3D debate visualization, refining UI, and splitting bundle load.",
    },
    {
      step: "03",
      title: "Human review, debugging, and testing",
      detail:
        "Inspected generated UI and diffs on localhost, caught the post-sidebar body overflow: hidden scroll lock on the Debate page, and verified native scroll + sticky behavior.",
    },
    {
      step: "04",
      title: "Final verification and deployment",
      detail:
        "Validated end-to-end flows locally, confirmed bundle size drop (~1.18 MB to 474 KB), approved commits for GitHub, and verified live deployment.",
    },
  ],
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "understand",
    step: "01",
    title: "Understand requirements",
    description:
      "Clarify user needs, edge cases, security boundaries, and acceptance criteria before opening a coding agent.",
    evidence:
      "Scoped CriticAI upgrade phases, admin security, and ShopifyGuard-RAG abstention rules upfront.",
  },
  {
    id: "plan",
    step: "02",
    title: "Plan architecture",
    description:
      "Decide system boundaries, state/data flow, API contracts, and UI structure so AI output stays coherent.",
    evidence:
      "Structured CriticAI's React + FastAPI + LangGraph multi-agent review pipeline before implementation.",
  },
  {
    id: "assign",
    step: "03",
    title: "Assign tasks to AI coding agents",
    description:
      "Break features into discrete, verifiable tasks for Codex, Antigravity, Cursor, or GitHub Copilot.",
    evidence:
      "Delegated CriticAI endpoint hardening, 3D debate visualization, and bundle splitting as scoped tasks.",
  },
  {
    id: "review",
    step: "04",
    title: "Review generated code",
    description:
      "Inspect every diff for layout regressions, security assumptions, type safety, and clean architecture.",
    evidence:
      "Reviewed every generated CriticAI UI and backend change before approving commits to GitHub.",
  },
  {
    id: "test",
    step: "05",
    title: "Test locally",
    description:
      "Run the app on localhost across desktop and mobile viewports and execute automated evals or test suites.",
    evidence:
      "Tested CriticAI flows on localhost and ran 63 automated evaluation tests in ShopifyGuard-RAG.",
  },
  {
    id: "debug",
    step: "06",
    title: "Debug issues",
    description:
      "Trace root causes systematically when agent-generated changes introduce subtle CSS, state, or API regressions.",
    evidence:
      "Traced broken Debate page scrolling to leftover body overflow: hidden after migrating to a top navbar.",
  },
  {
    id: "deploy",
    step: "07",
    title: "Deploy",
    description:
      "Push approved changes cleanly through Git workflows to Vercel or backend runtime environments.",
    evidence:
      "Shipped CriticAI and BreatheWise AI to live Vercel deployments with public repository history.",
  },
  {
    id: "verify",
    step: "08",
    title: "Verify",
    description:
      "Confirm live routes, bundle footprint, interactive flows, and error-free rendering after deployment.",
    evidence:
      "Verified CriticAI live app, /demo/debate route, and initial JS bundle reduction (~1.18 MB → 474 KB).",
  },
];

export const WORKFLOW_DISTINCTION = {
  heading: "Responsible AI-Assisted Engineering vs. Unverified Code Generation",
  promptingSummary:
    "Casual 'vibe coding' accepts unreviewed LLM output quickly, leaving hidden CSS scroll locks, oversized bundles, unguarded endpoints, and brittle assumptions.",
  engineeringSummary:
    "Responsible AI-assisted development pairs fast coding agents (Codex, Antigravity, Cursor, GitHub Copilot) with human architecture planning, line-by-line review, localhost testing, root-cause debugging, and live verification.",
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
    id: "ai-agentic-systems",
    category: "AI & Agentic Systems",
    summary:
      "Multi-agent orchestration, evaluation harnesses, retrieval pipelines, and tool-using workflows.",
    skills: [
      "AI Agents",
      "Multi-Agent Systems",
      "LangGraph",
      "LangChain",
      "LLM Evaluation",
      "RAG",
      "Prompt Engineering",
      "Tool Calling",
    ],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
    ],
  },
  {
    id: "ai-coding-tools",
    category: "AI Coding Tools",
    summary:
      "External coding agents and IDE assistants used with structured task planning and human review.",
    skills: [
      "Codex",
      "Antigravity",
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
    ],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    summary:
      "Responsive, accessible web interfaces with strict typing and bundle-conscious loading.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "BreatheWise AI", slug: "breathewise-ai" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    summary:
      "API services, schema validation, and model orchestration endpoints.",
    skills: ["Python", "FastAPI", "REST APIs"],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    summary:
      "Relational data persistence and vector stores for grounded semantic retrieval.",
    skills: ["PostgreSQL", "SQL", "ChromaDB", "Pinecone"],
    relatedWork: [
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
      { title: "CriticAI", slug: "critic-ai" },
    ],
  },
  {
    id: "engineering",
    category: "Engineering",
    summary:
      "Source control, containerization, automated testing, debugging, and API delivery.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "CI/CD",
      "Testing",
      "Debugging",
      "API Integration",
    ],
    relatedWork: [
      { title: "CriticAI", slug: "critic-ai" },
      { title: "ShopifyGuard-RAG", slug: "shopifyguard-rag" },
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
    description: "3 featured case studies ordered by priority",
    response: CASE_STUDIES.map(
      (study) =>
        `• ${study.shortTitle ?? study.title} (${study.role}) — ${study.measurableResult} [/work/${study.slug}]`
    ).join("\n"),
  },
  {
    command: "ai-engineering",
    description: "Codex & Antigravity upgrade case study on CriticAI",
    response: [
      `${AI_ENGINEERING_CASE_STUDY.title}`,
      `• Bundle Optimization: ${AI_ENGINEERING_CASE_STUDY.performanceMetric.before} -> ${AI_ENGINEERING_CASE_STUDY.performanceMetric.after}`,
      `• Debugging Fix: ${AI_ENGINEERING_CASE_STUDY.debuggingExample.title} (${AI_ENGINEERING_CASE_STUDY.debuggingExample.rootCause})`,
      `• Ownership: Planned phases, broke down tasks for Codex & Antigravity, tested on localhost, reviewed code, and approved before GitHub push.`,
    ].join("\n"),
  },
  {
    command: "workflow",
    description: "8-stage responsible AI-assisted engineering workflow",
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
    description: "6 capability groups tied to shipped projects",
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
