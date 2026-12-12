/**
 * Sadiq G Pasha Portfolio & Hub - script.js
 * Interactive rendering, search, category filtering, and theme switching
 */

// =============================================================================
// Data Sources: all public projects (live demos + source-only) & Medium Articles
// =============================================================================

const APPS_DATA = [
  {
    id: "brainsiphon",
    title: "BrainSiphon",
    category: "blueprints",
    categoryLabel: "AI Blueprints",
    badge: "500 Blueprints • 10M Scale",
    icon: "fa-solid fa-layer-group",
    description: "500 zero-noise production AI/ML engineering blueprints across 10 industries: signal vs noise, HLD, LLD, sequence diagrams, 14-role delivery guide, and 10M-user capacity models for enterprise architects.",
    pagesUrl: "https://sadiqgpasha89.github.io/BrainSiphon/",
    repoUrl: "https://github.com/sadiqgpasha89/BrainSiphon",
    tags: ["500 Blueprints", "10 Industries", "HLD / LLD", "Delivery Guide", "10M Scale"]
  },
  {
    id: "interviewgearup",
    title: "InterviewGearUp",
    category: "blueprints",
    categoryLabel: "Career & Interview AI",
    badge: "900+ Questions & LLM",
    icon: "fa-solid fa-graduation-cap",
    description: "Interview preparation platform organized across 4 experience gears (Junior to Lead/Staff) with 900+ deep technical questions across 9 tech roles, drill mode, community board, and automated LLM answer generation via GitHub Actions.",
    pagesUrl: "https://sadiqgpasha89.github.io/InterviewGearUp/",
    repoUrl: "https://github.com/sadiqgpasha89/InterviewGearUp",
    tags: ["900+ Questions", "4 Experience Gears", "LLM Answer Engine", "Gemini & Claude", "Zero Bloat"]
  },
  {
    id: "aws-ai-atlas",
    title: "AWS AI Atlas",
    category: "cloud",
    categoryLabel: "Cloud AI Atlas",
    badge: "Interactive Atlas • 69 Services",
    icon: "fa-brands fa-aws",
    description: "Interactive visual atlas covering 69 AWS services across 11 categories for AI/ML and Agentic systems, 6 reference architectures, 14 decision guides, cost calculator, and EM/PE leader toolkit.",
    pagesUrl: "https://sadiqgpasha89.github.io/aws-ai-atlas/",
    repoUrl: "https://github.com/sadiqgpasha89/aws-ai-atlas",
    tags: ["69 AWS Services", "Amazon Bedrock", "SageMaker", "14 Decision Guides", "EM/PE Toolkit"]
  },
  {
    id: "gcp-ai-atlas",
    title: "GCP AI Atlas",
    category: "cloud",
    categoryLabel: "Cloud AI Atlas",
    badge: "Interactive Atlas • 71 Services",
    icon: "fa-brands fa-google",
    description: "Curated decision atlas covering 71 Google Cloud services across 11 categories for AI systems, 6 reference architectures, 14 decision guides, solution shaper, and cost calculator.",
    pagesUrl: "https://sadiqgpasha89.github.io/gcp-ai-atlas/",
    repoUrl: "https://github.com/sadiqgpasha89/gcp-ai-atlas",
    tags: ["71 GCP Services", "Vertex AI / Agent Platform", "BigQuery ML", "14 Decision Guides", "Decision Matrix"]
  },
  {
    id: "azure-ai-atlas",
    title: "Azure AI Atlas",
    category: "cloud",
    categoryLabel: "Cloud AI Atlas",
    badge: "AI Mgmt OS • 59 Services",
    icon: "fa-brands fa-microsoft",
    description: "The AI Engineering Management Operating System: 59 Azure services, 13 reference architectures (Traditional/Agentic/GraphRAG, Multi-Agent), 23 decision guides with EM & PE lenses, and 5 operational playbooks.",
    pagesUrl: "https://sadiqgpasha89.github.io/azure-ai-atlas/",
    repoUrl: "https://github.com/sadiqgpasha89/azure-ai-atlas",
    tags: ["59 Azure Services", "13 Reference Architectures", "23 Decision Guides", "AI Engineering OS", "EM & PE Lenses"]
  },
  {
    id: "anti-money-laundering",
    title: "Sentinel AML",
    category: "fintech",
    categoryLabel: "FinTech & Security",
    badge: "Enterprise Security",
    icon: "fa-solid fa-shield-halved",
    description: "Enterprise hybrid-cloud AML solution combining wire-speed rule engines, Graph Neural Networks, and multi-agent investigator swarms for compliance and SAR generation.",
    pagesUrl: "https://sadiqgpasha89.github.io/Anti-Money-Laundering/",
    repoUrl: "https://github.com/sadiqgpasha89/Anti-Money-Laundering",
    tags: ["Agentic AI", "Graph Neural Networks", "Neo4j", "Hybrid Cloud", "AML Compliance"]
  },
  {
    id: "finrobot",
    title: "FinRobot",
    category: "fintech",
    categoryLabel: "FinTech & Security",
    badge: "Deterministic AI",
    icon: "fa-solid fa-chart-line",
    description: "Autonomous equity research multi-agent system that ingests SEC 10-K/10-Q filings with deterministic XBRL computational guardrails, preventing LLM numerical hallucinations.",
    pagesUrl: "https://sadiqgpasha89.github.io/FinRobot/",
    repoUrl: "https://github.com/sadiqgpasha89/FinRobot",
    tags: ["Multi-Agent", "SEC EDGAR", "XBRL", "Zero Hallucination", "Equity Research"]
  },
  {
    id: "procure2pay-fraud-detection",
    title: "Procure-to-Pay Fraud Detection",
    category: "fintech",
    categoryLabel: "FinTech & Security",
    badge: "Multi-Agent System",
    icon: "fa-solid fa-triangle-exclamation",
    description: "Multi-agent microservice platform detecting split invoices, shell vendors, bank diversions, and collusion with verifiable citations and MCP/A2A integration.",
    pagesUrl: "https://sadiqgpasha89.github.io/procure2pay-fraud-detection/",
    repoUrl: "https://github.com/sadiqgpasha89/procure2pay-fraud-detection",
    tags: ["LangGraph", "MCP", "A2A Protocol", "Fraud Detection", "Audit Citations"]
  },
  {
    id: "data-exfiltration-detection",
    title: "Sentinel Data Exfiltration Prevention",
    category: "fintech",
    categoryLabel: "FinTech & Security",
    badge: "Data Security",
    icon: "fa-solid fa-lock",
    description: "Tri-layered banking data loss prevention system intercepting insider threats and data leakage through wire-speed edge validation and behavioral anomaly scoring.",
    pagesUrl: "https://sadiqgpasha89.github.io/Data-Exfiltration-detection/",
    repoUrl: "https://github.com/sadiqgpasha89/Data-Exfiltration-detection",
    tags: ["DLP", "Edge Rules", "Anomaly Detection", "Insider Threat", "Banking Security"]
  },
  {
    id: "vendor-risk-onboarding",
    title: "Vendor Risk Onboarding",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "LangGraph Multi-Agent",
    icon: "fa-solid fa-microchip",
    description: "Autonomous vendor risk assessment system adhering to 'Let the LLM propose, let deterministic code decide' with multi-agent orchestration and compliance gates.",
    pagesUrl: "https://sadiqgpasha89.github.io/Vendor-Risk-Onboarding/",
    repoUrl: "https://github.com/sadiqgpasha89/Vendor-Risk-Onboarding",
    tags: ["LangGraph", "LLMOps", "Governance", "Gatekeeping", "Enterprise Due Diligence"]
  },
  {
    id: "retail-comp-intel",
    title: "Retail Competitor Intelligence",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "Autonomous Platform",
    icon: "fa-solid fa-store",
    description: "Enterprise autonomous agentic platform for retail market intelligence, competitor price tracking, assortment gap discovery, and market graph reasoning.",
    pagesUrl: "https://sadiqgpasha89.github.io/Retail-Comp-Intel-Agentic-Solution/",
    repoUrl: "https://github.com/sadiqgpasha89/Retail-Comp-Intel-Agentic-Solution",
    tags: ["Multimodal Embeddings", "Knowledge Graphs", "Dynamic Pricing", "Market Analytics"]
  },
  {
    id: "bsp-csc-rag-agent",
    title: "BSP-CSC Telecom RAG Platform",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "Zero-Trust RAG",
    icon: "fa-solid fa-server",
    description: "Autonomous customer support platform for telecommunications infrastructure featuring Zero-Trust Agentic RAG, deep diagnostic workflows, and sequence-based verification.",
    pagesUrl: "https://sadiqgpasha89.github.io/BSP-CSC-RAG-Agent/",
    repoUrl: "https://github.com/sadiqgpasha89/BSP-CSC-RAG-Agent",
    tags: ["Zero-Trust RAG", "FastAPI", "Telco Infrastructure", "Hybrid Cloud", "Diagnostics"]
  },
  {
    id: "aividya-tutor",
    title: "AIVidya Tutor",
    category: "blueprints",
    categoryLabel: "Voice & Multimodal AI",
    badge: "Voice-First EdTech",
    icon: "fa-solid fa-microphone-lines",
    description: "Voice-enabled AI teacher for Grades 7–12 across 8 school subjects in 20 languages, integrating synchronized transcripts with pedagogy tailored to CBSE/ICSE curriculums.",
    pagesUrl: "https://sadiqgpasha89.github.io/Ai-Vidya-Tutor/",
    repoUrl: "https://github.com/sadiqgpasha89/Ai-Vidya-Tutor",
    tags: ["Voice-First AI", "20 Languages", "NCERT / CBSE", "Speech Recognition", "EdTech"]
  },
  {
    id: "ledgerly",
    title: "Ledgerly Personal Finance",
    category: "fintech",
    categoryLabel: "FinTech & Security",
    badge: "Wealth Management",
    icon: "fa-solid fa-wallet",
    description: "Privacy-first personal finance and wealth management application providing UPI tracking, automated savings buckets, bill forecasting, and credit health insights.",
    pagesUrl: "https://sadiqgpasha89.github.io/Personal-Finance-Management-App/",
    repoUrl: "https://github.com/sadiqgpasha89/Personal-Finance-Management-App",
    tags: ["TypeScript", "Cash Flow Analytics", "UPI", "Budgeting Engine", "Personal Finance"]
  },
  {
    id: "geoai-agent",
    title: "GeoAI Agent",
    category: "blueprints",
    categoryLabel: "Geospatial & Spatial AI",
    badge: "Spatial AI",
    icon: "fa-solid fa-map-location-dot",
    description: "Conversational geospatial interface enabling natural language queries over spatial layers, land-use boundaries, and place-based geographic constraints.",
    pagesUrl: "https://sadiqgpasha89.github.io/GeoAI-Agent/",
    repoUrl: "https://github.com/sadiqgpasha89/GeoAI-Agent",
    tags: ["Geospatial AI", "Spatial Analysis", "GIS", "Natural Language Maps"]
  },
  {
    id: "motor-claim-ai",
    title: "MotorClaim AI",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "12 Agents • India-first",
    icon: "fa-solid fa-car-burst",
    description: "Enterprise agentic motor-insurance claims platform for India: first notice of loss, evidence intake, document extraction, coverage checks, fraud review, settlement calculation and audit logging, with human approval gates. Synthetic data prototype.",
    pagesUrl: "https://sadiqgpasha89.github.io/motor-claim-ai/",
    repoUrl: "https://github.com/sadiqgpasha89/motor-claim-ai",
    tags: ["12 AI Agents", "FastAPI", "Next.js 14", "Claims Orchestration", "Human-in-the-Loop"]
  },
  {
    id: "motor-claim-ai-poc",
    title: "MotorClaim AI — Working POC",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "End-to-End POC",
    icon: "fa-solid fa-file-shield",
    description: "Working end-to-end proof of concept covering the full claim lifecycle from loss reporting to settlement and payment, with coverage, damage, fraud and triage agents, role-based approvals and an audit trail. All data is synthetic.",
    pagesUrl: "https://motor-claim-ai-poc.vercel.app",
    repoUrl: "https://github.com/sadiqgpasha89/motor-claim-ai-poc",
    tags: ["FastAPI", "React + TypeScript", "Tailwind", "JWT Auth", "Vercel"]
  },
  {
    id: "convoiq",
    title: "ConvoIQ v2 — Telecom Transcript Intelligence",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "GCP • Evidence-Grounded",
    icon: "fa-solid fa-headset",
    description: "Analyzes telecom call and chat transcripts to surface issues, root causes, churn risk and compliance violations, then recommends credits or escalations. Every claim is tied to evidence and gated by a policy engine with human approval above set limits.",
    pagesUrl: "",
    repoUrl: "https://github.com/sadiqgpasha89/Convoiq-telecom-call-chat-transcript-solution",
    tags: ["Cloud Run", "BigQuery", "Pub/Sub", "Terraform", "Policy Engine"]
  },
  {
    id: "deep-agents-guide-code",
    title: "Deep Agents Guide — Companion Code",
    category: "blueprints",
    categoryLabel: "Code & Guides",
    badge: "Book Companion",
    icon: "fa-solid fa-book-open-reader",
    description: "Companion code for the unofficial guide to LangChain's Deep Agents: snippets organized by part and chapter plus five build-along projects covering deployment, context management, delegation, middleware, ACP, MCP and A2A.",
    pagesUrl: "",
    repoUrl: "https://github.com/sadiqgpasha89/deep-agents-guide-code",
    tags: ["LangChain", "LangGraph", "MCP", "A2A", "ACP", "5 Build-Along Projects"]
  },
  {
    id: "kan-growth-engine",
    title: "KAN Growth Engine",
    category: "agentic",
    categoryLabel: "Agentic AI",
    badge: "POC • Supervised Outreach",
    icon: "fa-solid fa-bullseye",
    description: "Evidence-backed B2B account intelligence and supervised email outreach. Working POC with fictional demo data and simulated email, built on a full product, architecture and deployment specification.",
    pagesUrl: "",
    repoUrl: "https://github.com/sadiqgpasha89/lead-generation-usecase",
    tags: ["Next.js", "Agentic Workflows", "Account Intelligence", "Human Approval", "Drizzle"]
  },
  {
    id: "soundsprout",
    title: "SoundSprout",
    category: "blueprints",
    categoryLabel: "Mobile App",
    badge: "Android • Ages 3-7",
    icon: "fa-solid fa-seedling",
    description: "Offline Android phonics and early-learning app for children aged 3 to 7: 50 phonics lessons, letter tracing, read-along stories, Word of the Day and science activities, with no ads and no child accounts.",
    pagesUrl: "",
    repoUrl: "",
    privacyUrl: "https://sadiqgpasha89.github.io/soundsprout-privacy/",
    tags: ["Android", "Kotlin", "Phonics", "Offline-first", "Privacy by Design"]
  }
];

const ARTICLES_DATA = [
  {
    title: "FinRobot — Making an LLM Unable to Lie About Numbers",
    url: "https://medium.com/@sadiqgpasha89/finrobot-making-an-llm-unable-to-lie-about-numbers-7ca06c93d25f",
    date: "Nov 17, 2026",
    category: "security",
    series: "Deterministic AI",
    readTime: "8 min read",
    summary: "How to engineer financial multi-agent systems where LLMs analyze qualitative narratives while deterministic code and XBRL models guarantee 100% numerical accuracy and citations."
  },
  {
    title: "Zero-Trust Agentic RAG for Telecom Support: Architecture, Sequence Flows, and the Bugs That Taught Us",
    url: "https://medium.com/@sadiqgpasha89/zero-trust-agentic-rag-for-telecom-support-architecture-sequence-flows-and-the-bugs-that-taught-cf2881f6b55d",
    date: "Nov 08, 2026",
    category: "agents",
    series: "Telecom & RAG",
    readTime: "11 min read",
    summary: "Deep architectural breakdown of an autonomous customer support agent for enterprise telecommunications. Covers sequence flows, hybrid-cloud deployment, and real-world retrieval failure modes."
  },
  {
    title: "Catching Procure-to-Pay Fraud with Agents (Part 3/3): Real LLMs, Real Failures, Tests, and the GCP Path",
    url: "https://medium.com/@sadiqgpasha89/catching-procure-to-pay-fraud-with-agents-part-3-3-real-llms-real-failures-tests-and-the-gcp-e896aa712c78",
    date: "Nov 07, 2026",
    category: "fraud",
    series: "Fraud Detection Series",
    readTime: "10 min read",
    summary: "The final installment on P2P fraud detection: hardening against LLM failure modes, synthetic fraud testing datasets, automated evals, and production GCP deployment."
  },
  {
    title: "Catching Procure-to-Pay Fraud with Agents (Part 2/3): MCP, A2A, RAG — and Citations a Model Can't Fake",
    url: "https://medium.com/@sadiqgpasha89/catching-procure-to-pay-fraud-with-agents-part-2-3-mcp-a2a-rag-and-citations-a-model-cant-b034375d59f3",
    date: "Nov 07, 2026",
    category: "fraud",
    series: "Fraud Detection Series",
    readTime: "9 min read",
    summary: "Integrating Model Context Protocol (MCP) and Agent-to-Agent (A2A) communications to build forensic audit trails and cryptographically grounded citations that models cannot fake."
  },
  {
    title: "Catching Procure-to-Pay Fraud with Agents (Part 1/3): Architecture and the Fast Path",
    url: "https://medium.com/@sadiqgpasha89/catching-procure-to-pay-fraud-with-agents-part-1-3-architecture-and-the-fast-path-32d2dad0c328",
    date: "Nov 07, 2026",
    category: "fraud",
    series: "Fraud Detection Series",
    readTime: "8 min read",
    summary: "Designing a high-throughput hybrid system for catching split invoices, shell vendors, and account diversion using fast-path edge rule filters coupled with deep multi-agent investigation."
  },
  {
    title: "Vendor Risk Onboarding with Agentic AI: Let the LLM Propose, Let Code Decide",
    url: "https://medium.com/@sadiqgpasha89/vendor-risk-onboarding-with-agentic-ai-let-the-llm-propose-let-code-decide-ebd7b5e57310",
    date: "Nov 05, 2026",
    category: "agents",
    series: "Governance & LangGraph",
    readTime: "7 min read",
    summary: "A production design pattern for high-stakes enterprise workflows: leveraging LLM versatility for parsing messy vendor disclosures while strictly confining approvals to deterministic code."
  },
  {
    title: "Sentinel — Data-Exfiltration Detector using Agentic AI",
    url: "https://medium.com/@sadiqgpasha89/sentinel-data-exfiltration-detector-using-agentic-ai-d902d3d8f199",
    date: "Nov 04, 2026",
    category: "security",
    series: "Cybersecurity & DLP",
    readTime: "8 min read",
    summary: "Architecting a multi-tiered data exfiltration detection engine for financial institutions that intercepts insider threats and unauthorized transfers via edge heuristics and agent reasoning."
  },
  {
    title: "Fighting Money Laundering with Agentic AI: A Four-Tier Architecture of Rules, ML, Graphs and Investigators",
    url: "https://medium.com/@sadiqgpasha89/fighting-money-laundering-with-agentic-ai-a-four-tier-architecture-of-rules-ml-graphs-and-42cb850831a8",
    date: "Nov 03, 2026",
    category: "security",
    series: "FinTech & AML",
    readTime: "12 min read",
    summary: "A blueprint for hybrid-cloud AML: combining deterministic rule checks, anomaly scoring, Neo4j graph traversal for smurfing detection, and autonomous agent swarms generating SAR reports."
  },
  {
    title: "I Built a Voice-Enabled AI Teacher That Runs Entirely on My Computer",
    url: "https://medium.com/@sadiqgpasha89/i-built-a-voice-enabled-ai-teacher-that-runs-entirely-on-my-own-computer-16f42a2b6968",
    date: "Nov 03, 2026",
    category: "voice",
    series: "Voice AI & EdTech",
    readTime: "9 min read",
    summary: "How to build an offline, low-latency, voice-interactive tutor for Grades 7–12 across 20 languages using local speech models, real-time transcripts, and curated syllabus guardrails."
  },
  {
    title: "Autogen — Easy way to build multi-conversational agents — Part 1",
    url: "https://medium.com/@sadiqgpasha89/autogen-easy-way-to-build-multi-conversational-agents-part-1-5213be5d486d",
    date: "May 2024",
    category: "agents",
    series: "AutoGen Series",
    readTime: "7 min read",
    summary: "Hands-on guide to Microsoft AutoGen: foundational concepts, ConversableAgent and UserProxyAgent configuration, two-agent setups, and code execution dynamics."
  },
  {
    title: "Autogen — Easy way to build multi-conversational agents — Part 2",
    url: "https://medium.com/@sadiqgpasha89/autogen-easy-way-to-build-multi-conversational-agents-part-2-70c5adfcdfe1",
    date: "May 2024",
    category: "agents",
    series: "AutoGen Series",
    readTime: "8 min read",
    summary: "Advanced multi-agent orchestration with AutoGen: GroupChatManager, custom speaker selection, function calling integration, and state machine routing."
  }
];

// =============================================================================
// State Management
// =============================================================================

let currentAppFilter = 'all';
let currentAppSearch = '';

let currentArticleFilter = 'all';
let currentArticleSearch = '';

// =============================================================================
// DOM Elements
// =============================================================================

const appsGrid = document.getElementById('appsGrid');
const noAppsFound = document.getElementById('noAppsFound');
const appSearchInput = document.getElementById('appSearchInput');
const appClearSearch = document.getElementById('appClearSearch');
const appCategoryFilters = document.getElementById('appCategoryFilters');
const resetAppFilterBtn = document.getElementById('resetAppFilterBtn');

const articlesGrid = document.getElementById('articlesGrid');
const noArticlesFound = document.getElementById('noArticlesFound');
const articleSearchInput = document.getElementById('articleSearchInput');
const articleClearSearch = document.getElementById('articleClearSearch');
const articleCategoryFilters = document.getElementById('articleCategoryFilters');
const resetArticleFilterBtn = document.getElementById('resetArticleFilterBtn');

const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const currentYearSpan = document.getElementById('currentYear');

// =============================================================================
// Render Functions
// =============================================================================

function renderApps() {
  const filtered = APPS_DATA.filter(app => {
    const matchesCategory = (currentAppFilter === 'all') || (app.category === currentAppFilter);
    const searchLower = currentAppSearch.toLowerCase().trim();
    const matchesSearch = !searchLower || 
      app.title.toLowerCase().includes(searchLower) ||
      app.description.toLowerCase().includes(searchLower) ||
      app.categoryLabel.toLowerCase().includes(searchLower) ||
      app.tags.some(t => t.toLowerCase().includes(searchLower));

    return matchesCategory && matchesSearch;
  });

  const appResults = document.getElementById('appResultsCount');
  if (appResults) appResults.textContent = `Showing ${filtered.length} of ${APPS_DATA.length} projects`;

  if (filtered.length === 0) {
    appsGrid.innerHTML = '';
    noAppsFound.style.display = 'block';
  } else {
    noAppsFound.style.display = 'none';
    appsGrid.innerHTML = filtered.map((app, idx) => `
      <article class="app-card" data-category="${app.category}" style="--i:${Math.min(idx, 12)}">
        <div class="app-card-top">
          <div class="app-card-header">
            <div class="app-icon-wrapper">
              <i class="${app.icon}"></i>
            </div>
            <span class="app-badge">${app.badge}</span>
          </div>
          <div class="app-status ${app.pagesUrl ? 'is-live' : 'is-source'}"><span class="status-dot"></span>${app.pagesUrl ? 'Live demo' : (app.repoUrl ? 'Source only' : 'Private project')}</div>
          <h3 class="app-title">${app.title}</h3>
          <p class="app-desc">${app.description}</p>
        </div>

        <div class="app-tags">
          ${app.tags.map(t => `<span class="app-tag">${t}</span>`).join('')}
        </div>

        <div class="app-card-actions">
          ${app.pagesUrl ? `
          <a href="${app.pagesUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" aria-label="Launch ${app.title} (opens in new tab)">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Launch App
          </a>` : ''}
          ${app.privacyUrl ? `
          <a href="${app.privacyUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" aria-label="Read ${app.title} privacy policy (opens in new tab)">
            <i class="fa-solid fa-shield-halved"></i> Privacy Policy
          </a>` : ''}
          ${app.repoUrl ? `<a href="${app.repoUrl}" target="_blank" rel="noopener" class="btn ${app.pagesUrl ? 'btn-secondary' : 'btn-primary'} btn-sm" aria-label="View ${app.title} source on GitHub (opens in new tab)" title="View Source on GitHub">
            <i class="fa-brands fa-github"></i> ${app.pagesUrl ? 'Code' : 'View Source'}
          </a>` : ''}
        </div>
      </article>
    `).join('');
  }
}

function renderArticles() {
  const filtered = ARTICLES_DATA.filter(art => {
    const matchesCategory = (currentArticleFilter === 'all') || (art.category === currentArticleFilter);
    const searchLower = currentArticleSearch.toLowerCase().trim();
    const matchesSearch = !searchLower ||
      art.title.toLowerCase().includes(searchLower) ||
      art.summary.toLowerCase().includes(searchLower) ||
      art.series.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    articlesGrid.innerHTML = '';
    noArticlesFound.style.display = 'block';
  } else {
    noArticlesFound.style.display = 'none';
    articlesGrid.innerHTML = filtered.map(art => `
      <article class="article-card" data-category="${art.category}">
        <div>
          <div class="article-card-header">
            <div class="article-date-meta">
              <i class="fa-regular fa-calendar"></i>
              <span>${art.date}</span>
              <span>•</span>
              <span>${art.readTime}</span>
            </div>
            <span class="article-series-badge">${art.series}</span>
          </div>

          <h3 class="article-title">
            <a href="${art.url}" target="_blank" rel="noopener">${art.title}</a>
          </h3>

          <p class="article-summary">${art.summary}</p>
        </div>

        <div class="article-footer">
          <a href="${art.url}" target="_blank" rel="noopener" class="read-btn">
            Read on Medium <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </article>
    `).join('');
  }
}

// =============================================================================
// Event Handlers: Search & Filter
// =============================================================================

// App Search
appSearchInput.addEventListener('input', (e) => {
  currentAppSearch = e.target.value;
  appClearSearch.style.display = currentAppSearch ? 'block' : 'none';
  renderApps();
});

appClearSearch.addEventListener('click', () => {
  appSearchInput.value = '';
  currentAppSearch = '';
  appClearSearch.style.display = 'none';
  renderApps();
  appSearchInput.focus();
});

// App Category Filter
appCategoryFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;

  appCategoryFilters.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  appCategoryFilters.querySelectorAll('.pill-btn').forEach(b => b.setAttribute('aria-pressed', b === btn));

  currentAppFilter = btn.dataset.filter;
  renderApps();
});

resetAppFilterBtn.addEventListener('click', () => {
  currentAppFilter = 'all';
  currentAppSearch = '';
  appSearchInput.value = '';
  appClearSearch.style.display = 'none';

  appCategoryFilters.querySelectorAll('.pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === 'all');
  });

  renderApps();
});

// Article Search
articleSearchInput.addEventListener('input', (e) => {
  currentArticleSearch = e.target.value;
  articleClearSearch.style.display = currentArticleSearch ? 'block' : 'none';
  renderArticles();
});

articleClearSearch.addEventListener('click', () => {
  articleSearchInput.value = '';
  currentArticleSearch = '';
  articleClearSearch.style.display = 'none';
  renderArticles();
  articleSearchInput.focus();
});

// Article Category Filter
articleCategoryFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;

  articleCategoryFilters.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  currentArticleFilter = btn.dataset.filter;
  renderArticles();
});

resetArticleFilterBtn.addEventListener('click', () => {
  currentArticleFilter = 'all';
  currentArticleSearch = '';
  articleSearchInput.value = '';
  articleClearSearch.style.display = 'none';

  articleCategoryFilters.querySelectorAll('.pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === 'all');
  });

  renderArticles();
});

// =============================================================================
// Theme Switcher (Dark / Light)
// =============================================================================

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// =============================================================================
// Navigation & Mobile Menu
// =============================================================================

mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const isOpen = navMenu.classList.contains('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileMenuBtn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

// Close mobile menu on nav click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// =============================================================================
// Scroll to Top
// =============================================================================

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =============================================================================
// UX: active nav link on scroll, "/" to search, reveal on scroll
// =============================================================================

const sectionIds = ['about', 'github-pages', 'medium-articles', 'skills', 'contact'];
const navLinks = [...document.querySelectorAll('.nav-link')];

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(l => {
        const on = l.getAttribute('href') === `#${entry.target.id}`;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach(id => { const el = document.getElementById(id); if (el) navObserver.observe(el); });
}

document.addEventListener('keydown', e => {
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(tag)) {
    e.preventDefault();
    appSearchInput.focus();
    appSearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});

// Initialization
// =============================================================================

function updateDynamicCounts() {
  const appCountBadge = document.getElementById('appCountBadge');
  if (appCountBadge) appCountBadge.textContent = APPS_DATA.length;

  document.querySelectorAll('[data-app-count]').forEach(el => { el.textContent = APPS_DATA.length; });
  document.querySelectorAll('[data-article-count]').forEach(el => { el.textContent = ARTICLES_DATA.length; });

  const articleCountBadge = document.getElementById('articleCountBadge');
  if (articleCountBadge) articleCountBadge.textContent = ARTICLES_DATA.length;

  // Update filter pill counts
  const categoryCounts = APPS_DATA.reduce((acc, app) => {
    acc[app.category] = (acc[app.category] || 0) + 1;
    return acc;
  }, {});

  const allPillCount = document.querySelector('#appCategoryFilters .pill-btn[data-filter="all"] .count');
  if (allPillCount) allPillCount.textContent = APPS_DATA.length;

  Object.entries(categoryCounts).forEach(([cat, count]) => {
    const pillCount = document.querySelector(`#appCategoryFilters .pill-btn[data-filter="${cat}"] .count`);
    if (pillCount) pillCount.textContent = count;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateDynamicCounts();
  renderApps();
  renderArticles();

  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
