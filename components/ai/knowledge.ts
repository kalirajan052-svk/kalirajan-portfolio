import { profile, projects, experience, education, certifications } from "@/lib/data";

export type Answer = { text: string; links?: { label: string; href: string }[] };

/** w = weight; specific topics outrank generic words like "about" or "experience". */
type Intent = { keys: string[]; answer: () => Answer; w?: number };

const yrs = new Date().getFullYear() - 2014;

const intents: Intent[] = [
  {
    keys: ["hi", "hello", "hey", "vanakkam", "hola", "good morning", "good evening"],
    answer: () => ({
      text: `Vanakkam! 👋 I'm Kali.AI — an assistant trained on ${profile.firstName}'s resume. Ask me about his experience, projects, tech stack, leadership or how to get in touch.`,
    }),
  },
  {
    keys: ["who", "summary", "introduce", "yourself", "profile", "kalirajan", "background"],
    answer: () => ({
      text: `${profile.name} is a ${profile.role} with 12+ years of enterprise experience. He specialises in SaaS-based GRC (Governance, Risk & Compliance), Risk Management, Payroll and HRMS platforms — architecting Angular Micro-Frontends, Python FastAPI / Django REST microservices and .NET solutions, building AI workflows with LangChain & LangGraph, and leading an 11-member team.`,
      links: [{ label: "About page", href: "/about" }],
    }),
  },
  {
    keys: ["experience", "years", "career", "work", "worked", "companies", "company", "job", "history", "employment"],
    answer: () => ({
      text:
        `${yrs}+ years in the industry across ${experience.length} companies:\n` +
        experience.map((e) => `• ${e.role} — ${e.company} (${e.period})`).join("\n"),
      links: [{ label: "Full timeline", href: "/experience" }],
    }),
  },
  {
    w: 3,
    keys: ["current", "aparajitha", "now", "present", "role", "tech lead", "lead"],
    answer: () => ({
      text: `Currently Tech Lead — Full Stack Developer at Aparajitha Corporate Services (Madurai) since Aug 2016. He leads an 11-member team, architected the GRC platform's microservices, designed an Angular Micro-Frontend with Module Federation (5 independently deployable modules), set up GitLab CI/CD + Nginx + Docker, and cut the delivery cycle by 30%.`,
      links: [{ label: "Experience", href: "/experience" }],
    }),
  },
  {
    keys: ["project", "projects", "portfolio", "built", "products", "case study"],
    answer: () => ({
      text: "Key projects:\n" + projects.map((p) => `• ${p.title} — ${p.subtitle} (${p.role})`).join("\n"),
      links: [{ label: "Browse projects", href: "/projects" }],
    }),
  },
  {
    w: 3,
    keys: ["grc", "governance", "flagship", "grc platform"],
    answer: () => ({
      text: "The GRC Platform is his current flagship: a multi-tenant SaaS covering Payroll, Time & Attendance, Statutory Master, General Master and Statutory Records. Built on Angular Micro-Frontends + FastAPI async microservices, it automates Form A/B/C, PF/ESI registers, returns, abstracts and notices — cutting manual compliance effort by 80%. RBAC isolates each client organisation.",
      links: [{ label: "GRC case study", href: "/projects/grc-platform" }],
    }),
  },
  {
    w: 3,
    keys: ["compfie", "labour", "labor", "contract labour"],
    answer: () => ({
      text: "Compfie-2 is a Contract & Core Labour Compliance SaaS. He led 11 engineers across 5 modules (Statutory, Master Data, Payroll, Reporting, Time Office) with a Django REST + Angular SPA, and automated vendor checklists, compliance MIS Excel reports and income-tax deduction workflows.",
      links: [{ label: "Compfie-2", href: "/projects/compfie-2" }],
    }),
  },
  {
    w: 3,
    keys: ["biometric", "suprema", "fingerprint", "face", "attendance", "time office", "proximity"],
    answer: () => ({
      text: "He integrated the Suprema Biometric SDK for multi-modal attendance — Fingerprint, Face, Barcode and Proximity Card — and built a real-time sync engine with exception reporting and shift reconciliation for contract and core employees.",
      links: [{ label: "Biometric Time Office", href: "/projects/biometric-time-office" }],
    }),
  },
  {
    w: 3,
    keys: ["payroll", "salary", "tds", "income tax", "192", "arrears", "dinero"],
    answer: () => ({
      text: "Payroll is a core strength: he built a dynamic salary computation engine handling TDS, income tax (Sec 192), arrears and deductions with automated Excel MIS — and earlier designed the Dinero payroll engine (Fixed, Monthly, Conditional components) with state-act-wise statutory registers.",
      links: [{ label: "Dinero Payroll", href: "/projects/dinero-payroll" }],
    }),
  },
  {
    w: 3,
    keys: ["compliance", "statutory", "register", "pf", "esi", "returns", "form"],
    answer: () => ({
      text: "He's deep in Indian statutory & labour-law compliance: automated generation of government-mandated documents (Form A/B/C, PF/ESI registers, returns, abstracts, notices) reducing manual effort by 80%.",
      links: [{ label: "Projects", href: "/projects" }],
    }),
  },
  {
    keys: ["skill", "skills", "stack", "tech", "technologies", "tools", "expertise", "know"],
    answer: () => ({
      text: "Tech stack:\n• Frontend: Angular 15+, TypeScript, Module Federation, HTML5/CSS3, Bootstrap\n• Backend: Python FastAPI, Django REST, ASP.NET Core, C#, VB.NET\n• AI / ML: LangChain, LangGraph, RAG, Prompt Engineering, LLM APIs, Hugging Face, Ollama, Pandas, NumPy, scikit-learn\n• Databases: MySQL, SQL Server, Oracle 11g\n• DevOps: GitLab CI/CD, Docker, Nginx, IIS, SVN\n• Reporting: Crystal Reports, RDLC, Excel MIS",
      links: [{ label: "Skills page", href: "/skills" }],
    }),
  },
  {
    w: 3,
    keys: ["angular", "frontend", "front-end", "typescript", "ui", "micro-frontend", "microfrontend", "module federation"],
    answer: () => ({
      text: "Frontend: Angular 15+ and TypeScript at expert level. He designed an Angular Micro-Frontend using Module Federation so 5 domain modules (Payroll, Time Office, Statutory, Reports, Admin) deploy independently — lowering release risk and enabling parallel team delivery.",
    }),
  },
  {
    w: 3,
    keys: ["python", "fastapi", "django", "backend", "back-end", "api", "pydantic", "rest"],
    answer: () => ({
      text: "Backend: Python FastAPI (async I/O, Pydantic validation, OpenAPI/Swagger docs) and Django REST Framework. He replaced legacy monolithic Django views on critical computation paths with high-performance FastAPI microservices.",
    }),
  },
  {
    w: 3,
    keys: ["ai", "ml", "llm", "langchain", "langgraph", "rag", "genai", "generative", "agent", "agents", "prompt", "machine learning", "hugging face", "ollama"],
    answer: () => ({
      text: "AI / ML: he builds LLM-powered workflows with LangChain and LangGraph — RAG pipelines, prompt engineering, tool-calling agents and LLM APIs (Claude / GPT), plus local models via Ollama and Hugging Face. For data work he uses Pandas, NumPy and scikit-learn. He's also Google AI Essentials certified (2025).",
      links: [{ label: "Skills page", href: "/skills" }],
    }),
  },
  {
    w: 3,
    keys: ["risk", "risk management", "vendor", "audit", "internal control", "internal controls", "controls"],
    answer: () => ({
      text: "Risk Management is a labour-law domain SaaS: a statutory risk register with likelihood / impact scoring, vendor & contractor audits with evidence and compliance scoring, an internal controls library with periodic testing, and corrective-action workflows with escalation — built on Angular + FastAPI / Django.",
      links: [{ label: "Risk Management case study", href: "/projects/risk-management" }],
    }),
  },
  {
    w: 3,
    keys: [".net", "dotnet", "c#", "csharp", "asp", "vb", "vb.net"],
    answer: () => ({
      text: "He has strong .NET roots — ASP.NET Core, C#, VB.NET, LINQ and .NET Web Services. At The Chennai Silks he built Windows HRMS, Payroll and Inventory systems in a 3-tier architecture with Oracle 11g.",
    }),
  },
  {
    w: 3,
    keys: ["microservice", "microservices", "architecture", "architect", "design", "saas", "multi-tenant", "tenant"],
    answer: () => ({
      text: "Architecture: microservice decomposition of the GRC platform into independent Payroll, Time & Attendance, Statutory Master, General Master and Statutory Records services; Angular Micro-Frontend shell; RBAC multi-tenant isolation; Nginx reverse proxy; containerised zero-downtime deploys.",
      links: [{ label: "See architecture", href: "/projects/grc-platform" }],
    }),
  },
  {
    w: 3,
    keys: ["devops", "ci", "cd", "ci/cd", "gitlab", "docker", "nginx", "deploy", "deployment", "pipeline"],
    answer: () => ({
      text: "DevOps: he established GitLab CI/CD pipelines, Nginx reverse-proxy configs and containerised (Docker) deployments for zero-downtime production releases. Also experienced with IIS and SVN.",
    }),
  },
  {
    w: 3,
    keys: ["database", "sql", "mysql", "oracle", "server", "stored procedure"],
    answer: () => ({
      text: "Databases: MySQL, Oracle 11g and SQL Server — ORM design, stored procedures and triggers.",
    }),
  },
  {
    w: 3,
    keys: ["team", "leadership", "manage", "management", "mentor", "sprint", "agile", "code review"],
    answer: () => ({
      text: "Leadership: leads an 11-member cross-functional team (Angular + Python). Runs sprint planning, code reviews, client UAT and requirement workshops — which reduced the delivery cycle by 30%.",
    }),
  },
  {
    w: 3,
    keys: ["education", "degree", "mca", "college", "study", "studied", "university", "qualification", "bcom", "b.com"],
    answer: () => ({
      text: "Education:\n" + education.map((e) => `• ${e.degree} — ${e.school} (${e.period}, ${e.score})`).join("\n"),
      links: [{ label: "About", href: "/about" }],
    }),
  },
  {
    w: 3,
    keys: ["certification", "certifications", "certificate", "award", "achievement", "prize", "karate", "martial", "sqay", "hobby"],
    answer: () => ({
      text: "Certifications & achievements:\n" + certifications.map((c) => `• ${c.title} — ${c.org}${c.year ? " (" + c.year + ")" : ""}`).join("\n"),
    }),
  },
  {
    w: 3,
    keys: ["contact", "email", "mail", "phone", "call", "reach", "hire", "available", "linkedin", "connect", "freelance", "opportunity"],
    answer: () => ({
      text: `You can reach ${profile.firstName} at:\n✉ ${profile.email}\n✆ ${profile.phone}\n📍 ${profile.location}`,
      links: [{ label: "Contact page", href: "/contact" }, { label: "Send email", href: `mailto:${profile.email}` }],
    }),
  },
  {
    w: 3,
    keys: ["where", "location", "live", "based", "city", "sivakasi", "madurai", "tamil nadu", "relocate"],
    answer: () => ({ text: `He's based in ${profile.location} and works with Aparajitha Corporate Services, Madurai.` }),
  },
  {
    w: 3,
    keys: ["resume", "cv", "download", "pdf"],
    answer: () => ({ text: "Here's the full resume as a PDF.", links: [{ label: "Download resume", href: profile.resume }] }),
  },
  {
    w: 3,
    keys: ["language", "languages", "speak", "english", "tamil"],
    answer: () => ({ text: "Languages: English (Professional) and Tamil (Native)." }),
  },
];

export const suggestions = [
  "Who is Kalirajan?",
  "What's his tech stack?",
  "Tell me about the GRC platform",
  "What AI / ML skills does he have?",
  "Leadership experience?",
  "How do I contact him?",
];

export function answer(question: string): Answer {
  const q = " " + question.toLowerCase().replace(/[?!.,]/g, " ") + " ";
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    let score = 0;
    for (const k of intent.keys) {
      if (q.includes(" " + k + " ") || (k.length > 4 && q.includes(k))) score += (k.length > 4 ? 2 : 1) * (intent.w ?? 1);
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }
  if (best) return best.answer();
  return {
    text: "Hmm, I'm not sure about that one 🤔. I know about his experience, projects (GRC, Risk Management, Compfie-2, Biometric, Payroll), tech stack, AI / ML skills, leadership, education and contact details — try asking about one of those!",
  };
}
