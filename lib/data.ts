// ---------------------------------------------------------------------------
// Single source of truth for the whole portfolio.
// Every page reads from here — edit this file to update the site.
// ---------------------------------------------------------------------------

export const profile = {
  name: "S Kalirajan",
  firstName: "Kalirajan",
  initials: "SK",
  role: "Full Stack Developer & Tech Lead",
  roles: [
    "Full Stack Developer",
    "Tech Lead",
    "Microservices Architect",
    "Micro-Frontend Engineer",
    "GRC & Payroll SaaS Specialist",
  ],
  tagline:
    "I architect multi-tenant SaaS platforms for Governance, Risk & Compliance — from Angular Micro-Frontends to async FastAPI microservices.",
  summary:
    "Results-driven Full Stack Developer and Tech Lead with 12+ years of enterprise software experience, specialising in SaaS-based GRC (Governance, Risk & Compliance), Payroll, and HRMS platforms. Proficient in Angular Micro-Frontend architecture, Python FastAPI & Django REST microservices, .NET solutions and AI-powered workflows with LangChain & LangGraph. Proven track record leading 11-member cross-functional teams to deliver scalable, multi-tenant compliance platforms aligned with Indian statutory and labour law requirements. Passionate about clean architecture, DevOps automation, and high-impact engineering leadership.",
  email: "kalirajan052@gmail.com",
  phone: "+91 8428 949 743",
  phoneHref: "tel:+918428949743",
  location: "Sivakasi, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/kalirajan-s-43268598/",
  resume: "/Kalirajan_Resume.pdf",
  available: true,
  languages: [
    { name: "English", level: "Professional" },
    { name: "Tamil", level: "Native" },
  ],
};

export const stats = [
  { value: 12, suffix: "+", label: "Years IT Experience" },
  { value: 11, suffix: "+", label: "Engineers Led" },
  { value: 6, suffix: "+", label: "SaaS Modules" },
  { value: 80, suffix: "%", label: "Manual Compliance Effort Cut" },
];

export const coreExpertise = [
  { title: "GRC & Compliance", desc: "Governance, Risk & Compliance SaaS aligned to Indian statutory & labour law.", icon: "shield" },
  { title: "Payroll Systems", desc: "Dynamic salary engines — TDS, Sec 192 income tax, arrears & deductions.", icon: "payroll" },
  { title: "Time & Attendance", desc: "Biometric capture, shift scheduling & real-time sync engines.", icon: "clock" },
  { title: "Statutory Records", desc: "Auto-generated registers, returns, abstracts & notices (Form A/B/C, PF/ESI).", icon: "records" },
  { title: "Microservices / FastAPI", desc: "Async I/O services with Pydantic validation & OpenAPI docs.", icon: "micro" },
  { title: "Micro-Frontend (Angular)", desc: "Module Federation — independently deployable domain modules.", icon: "mfe" },
  { title: "SaaS Architecture", desc: "Multi-tenant platforms with RBAC & organisation isolation.", icon: "cloud" },
  { title: "Biometric SDK / APIs", desc: "Suprema SDK — Fingerprint, Face, Barcode & Proximity Card.", icon: "finger" },
  { title: "CI/CD & DevOps", desc: "GitLab pipelines, Nginx, Docker — zero-downtime releases.", icon: "devops" },
] as const;

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Languages"
  | "Databases"
  | "DevOps"
  | "AI / ML"
  | "Tools";

export type Skill = { name: string; icon: string; level: number; category: SkillCategory };

export const skills: Skill[] = [
  // Frontend
  { name: "Angular 15+", icon: "angular", level: 95, category: "Frontend" },
  { name: "TypeScript", icon: "typescript", level: 95, category: "Frontend" },
  { name: "Module Federation", icon: "webpack", level: 90, category: "Frontend" },
  { name: "HTML5", icon: "html", level: 95, category: "Frontend" },
  { name: "CSS3", icon: "css", level: 90, category: "Frontend" },
  { name: "Bootstrap", icon: "bootstrap", level: 90, category: "Frontend" },
  { name: "JavaScript", icon: "javascript", level: 90, category: "Frontend" },
  // Backend
  { name: "Python FastAPI", icon: "fastapi", level: 95, category: "Backend" },
  { name: "Django REST", icon: "django", level: 95, category: "Backend" },
  { name: "ASP.NET Core", icon: "dotnet", level: 95, category: "Backend" },
  { name: "Pydantic", icon: "pydantic", level: 90, category: "Backend" },
  { name: "REST API Design", icon: "api", level: 95, category: "Backend" },
  { name: "Microservices", icon: "micro", level: 85, category: "Backend" },
  // Languages
  { name: "Python", icon: "python", level: 95, category: "Languages" },
  { name: "C#", icon: "csharp", level: 95, category: "Languages" },
  { name: "VB.NET", icon: "dotnet", level: 85, category: "Languages" },
  { name: "TypeScript", icon: "typescript", level: 95, category: "Languages" },
  { name: "JavaScript", icon: "javascript", level: 90, category: "Languages" },
  // Databases
  { name: "MySQL", icon: "mysql", level: 85, category: "Databases" },
  { name: "SQL Server", icon: "mssql", level: 85, category: "Databases" },
  { name: "Oracle 11g", icon: "oracle", level: 80, category: "Databases" },
  // DevOps
  { name: "GitLab CI/CD", icon: "gitlab", level: 85, category: "DevOps" },
  { name: "Docker", icon: "docker", level: 80, category: "DevOps" },
  { name: "Nginx", icon: "nginx", level: 85, category: "DevOps" },
  { name: "IIS", icon: "windows", level: 85, category: "DevOps" },
  { name: "SVN", icon: "svn", level: 80, category: "DevOps" },
  // AI / ML
  { name: "LangChain", icon: "langchain", level: 80, category: "AI / ML" },
  { name: "LangGraph", icon: "langgraph", level: 75, category: "AI / ML" },
  { name: "RAG Pipelines", icon: "rag", level: 75, category: "AI / ML" },
  { name: "Prompt Engineering", icon: "prompt", level: 85, category: "AI / ML" },
  { name: "LLM APIs (Claude / GPT)", icon: "llm", level: 80, category: "AI / ML" },
  { name: "AI Agents & Tool Calling", icon: "agent", level: 75, category: "AI / ML" },
  { name: "Hugging Face", icon: "huggingface", level: 70, category: "AI / ML" },
  { name: "Ollama (Local LLMs)", icon: "ollama", level: 70, category: "AI / ML" },
  { name: "Pandas", icon: "pandas", level: 80, category: "AI / ML" },
  { name: "NumPy", icon: "numpy", level: 75, category: "AI / ML" },
  { name: "scikit-learn", icon: "sklearn", level: 70, category: "AI / ML" },
  // Tools
  { name: "VS Code", icon: "vscode", level: 95, category: "Tools" },
  { name: "Visual Studio", icon: "visualstudio", level: 95, category: "Tools" },
  { name: "PyCharm", icon: "pycharm", level: 85, category: "Tools" },
  { name: "Postman", icon: "postman", level: 90, category: "Tools" },
  { name: "Swagger / OpenAPI", icon: "swagger", level: 90, category: "Tools" },
  { name: "Crystal Reports / RDLC", icon: "sap", level: 85, category: "Tools" },
  { name: "Excel MIS", icon: "excel", level: 90, category: "Tools" },
];

export const proficiency = [
  { name: "Angular / TypeScript", value: 100 },
  { name: "Python / Django / FastAPI", value: 100 },
  { name: "ASP.NET / C#", value: 100 },
  { name: "REST API Design", value: 100 },
  { name: "Team Leadership", value: 100 },
  { name: "Microservices", value: 80 },
  { name: "SQL Databases", value: 80 },
  { name: "AI / LLM Engineering", value: 75 },
];

export const softSkills = [
  "Team Leadership (11+)",
  "Client Communication",
  "Sprint Planning",
  "Code Review",
  "Problem Solving",
  "Requirement Workshops",
  "Client UAT",
];

export const marqueeTech = [
  "angular", "typescript", "python", "fastapi", "django", "langchain", "langgraph", "dotnet", "csharp",
  "mysql", "mssql", "oracle", "huggingface", "ollama", "pandas", "gitlab", "docker", "nginx",
  "bootstrap", "html", "css", "javascript", "postman", "swagger", "vscode",
  "pycharm", "pydantic", "webpack",
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  current?: boolean;
  summary: string;
  highlights: { title?: string; text: string }[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Tech Lead — Full Stack Developer",
    company: "Aparajitha Corporate Services Pvt. Ltd.",
    location: "Madurai, Tamil Nadu",
    period: "Aug 2016 — Present",
    duration: "10+ Years",
    current: true,
    summary:
      "Leading enterprise SaaS compliance products end-to-end — architecture, delivery, DevOps and people.",
    highlights: [
      { title: "Team Leadership", text: "Led an 11-member engineering team across Angular Micro-Frontend SPA (frontend) and Python FastAPI / Django REST microservices (backend) for enterprise SaaS compliance products." },
      { title: "Microservices Design", text: "Architected the GRC platform with microservice decomposition — independent services for Payroll, Time & Attendance, Statutory Master, General Master and Statutory Records." },
      { title: "Micro-Frontend", text: "Designed an Angular Micro-Frontend using Module Federation, enabling independent deployability of 5 domain modules (Payroll, Time Office, Statutory, Reports, Admin)." },
      { title: "FastAPI", text: "Built high-performance FastAPI microservices with async I/O, Pydantic validation and OpenAPI/Swagger documentation for all internal APIs." },
      { title: "Payroll Engine", text: "Implemented a dynamic salary computation engine with TDS, income tax (Sec 192), arrears, deductions and automated Excel MIS generation." },
      { title: "Biometrics", text: "Integrated Suprema Biometric SDK for real-time multi-modal attendance capture (Fingerprint, Face, Barcode, Proximity Card)." },
      { title: "DevOps", text: "Established GitLab CI/CD pipelines, Nginx reverse-proxy configs and containerised deployments for zero-downtime production releases." },
      { title: "Delivery", text: "Conducted sprint planning, code reviews, client UAT and requirement workshops — reduced delivery cycle by 30%." },
    ],
    stack: ["angular", "typescript", "fastapi", "django", "python", "mysql", "gitlab", "nginx", "docker"],
  },
  {
    role: "Senior Programmer",
    company: "The Chennai Silks Pvt. Ltd.",
    location: "Tiruppur, Tamil Nadu",
    period: "Sep 2014 — Jul 2016",
    duration: "2 Years",
    summary: "Built in-house HRMS, payroll, inventory and procurement systems on .NET and Oracle.",
    highlights: [
      { text: "Built Windows HRMS, Payroll and Inventory Management systems using C#, VB.NET and ASP.NET in a 3-tier architecture with Oracle 11g." },
      { text: "Developed the Planner Entry System — automated employee performance tracking with scheduled Excel reports to C-Suite leadership." },
      { text: "Created the Sales & Purchase (TCS Centra) module on an Oracle backend for procurement and daily inventory reconciliation." },
    ],
    stack: ["csharp", "dotnet", "oracle", "excel"],
  },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  type: string;
  current?: boolean;
  category: "SaaS" | "Web" | "Desktop";
  accent: [string, string];
  cover: "grc" | "risk" | "compliance" | "biometric" | "payroll" | "portal";
  summary: string;
  stack: string[];
  highlights: string[];
  metrics: { value: string; label: string }[];
  architecture: string[];
};

export const projects: Project[] = [
  {
    slug: "grc-platform",
    index: "01",
    title: "GRC Platform",
    subtitle: "Governance, Risk & Compliance",
    role: "Tech Lead",
    type: "SaaS Multi-Tenant Product",
    current: true,
    category: "SaaS",
    accent: ["#f59e0b", "#facc15"],
    cover: "grc",
    summary:
      "An end-to-end GRC SaaS platform covering Payroll (On-Roll & Contract Labour), Time & Attendance, Statutory Master, General Master and Statutory Records — built on a Micro-Frontend + microservices architecture.",
    stack: ["angular", "fastapi", "django", "mysql", "gitlab", "nginx", "docker"],
    highlights: [
      "Spearheading development of an end-to-end GRC SaaS platform: Payroll (On-Roll & Contract Labour), Time & Attendance (biometric + shift scheduling), Statutory Master, General Master and Statutory Records (Registers, Returns, Abstracts, Notices).",
      "Adopted Micro-Frontend (Module Federation) architecture — each domain module deployed independently without a full-application rebuild, reducing release risk and enabling parallel team delivery.",
      "Designed FastAPI async microservices with Pydantic schemas and auto-generated OpenAPI/Swagger docs, replacing legacy monolithic Django views for critical computation paths.",
      "Automated generation of government-mandated statutory documents (Form A/B/C, PF/ESI registers, returns, abstracts, notices), reducing manual compliance effort by 80%.",
      "Implemented RBAC multi-tenant access control, allowing each client to manage compliance workflows isolated by organisation.",
    ],
    metrics: [
      { value: "80%", label: "Less manual compliance effort" },
      { value: "5", label: "Independently deployable modules" },
      { value: "0", label: "Downtime releases" },
    ],
    architecture: ["Angular Shell", "Module Federation", "Nginx Gateway", "FastAPI Services", "Django REST", "MySQL"],
  },
  {
    slug: "risk-management",
    index: "02",
    title: "Risk Management",
    subtitle: "Labour Law Risk, Vendor Audit & Internal Controls",
    role: "Tech Lead",
    type: "SaaS Multi-Tenant Product",
    current: true,
    category: "SaaS",
    accent: ["#fbbf24", "#ea580c"],
    cover: "risk",
    summary:
      "A risk management SaaS for the labour-law domain — identifying compliance risk, auditing vendors and contractors, and enforcing internal controls with evidence-backed workflows.",
    stack: ["angular", "fastapi", "django", "python", "mysql", "docker"],
    highlights: [
      "Labour-law risk register — maps statutory obligations (CLRA, PF, ESI, Minimum Wages, Shops & Establishments) to risk items with likelihood / impact scoring and heat-map dashboards.",
      "Vendor & contractor audit module — audit checklists, document evidence upload, observation tracking and compliance / non-compliance scoring per vendor and per site.",
      "Internal controls framework — control library, control owners, periodic testing schedules and deviation / exception tracking.",
      "Action-plan workflow — corrective actions with owners, due dates, escalation matrix and reminder notifications until closure.",
      "MIS & audit reports — role-based dashboards and Excel / PDF exports for management, auditors and client reviews.",
    ],
    metrics: [
      { value: "360°", label: "Vendor audit coverage" },
      { value: "Risk", label: "Heat-map scoring" },
      { value: "RBAC", label: "Multi-tenant controls" },
    ],
    architecture: ["Angular MFE", "Nginx Gateway", "FastAPI Risk Engine", "Django Audit Service", "MySQL"],
  },
  {
    slug: "compfie-2",
    index: "03",
    title: "Compfie-2",
    subtitle: "Contract & Core Labour Compliance",
    role: "Tech Lead",
    type: "SaaS Product",
    category: "SaaS",
    accent: ["#f97316", "#f59e0b"],
    cover: "compliance",
    summary:
      "A multi-client labour compliance SaaS spanning Statutory, Master Data, Payroll, Reporting and Time Office — delivered by an 11-member team.",
    stack: ["angular", "django", "typescript", "mysql"],
    highlights: [
      "Led an 11-member team across 5 SaaS modules: Statutory, Master Data, Payroll, Reporting and Time Office.",
      "Architected a Django ORM Serializer REST API backend and Angular SPA for real-time multi-client compliance management.",
      "Automated vendor checklists, compliance / non-compliance MIS Excel reports and income tax deduction workflows.",
    ],
    metrics: [
      { value: "11", label: "Engineers led" },
      { value: "5", label: "SaaS modules" },
      { value: "Multi", label: "Client real-time" },
    ],
    architecture: ["Angular SPA", "REST API", "Django Serializers", "Django ORM", "MySQL"],
  },
  {
    slug: "biometric-time-office",
    index: "04",
    title: "Biometric Time Office",
    subtitle: "Attendance Capture System",
    role: "Senior Programmer",
    type: "Windows + Web Application",
    category: "Desktop",
    accent: ["#10b981", "#facc15"],
    cover: "biometric",
    summary:
      "Multi-modal biometric attendance with a real-time sync engine for contract and core employees.",
    stack: ["csharp", "dotnet", "mysql"],
    highlights: [
      "Integrated Suprema third-party SDKs for multi-modal attendance: Fingerprint, Face Detection, Barcode and Proximity Card.",
      "Built a real-time sync engine for contract and core employees with exception reporting and shift reconciliation.",
    ],
    metrics: [
      { value: "4", label: "Capture modes" },
      { value: "Real-time", label: "Sync engine" },
      { value: "Shift", label: "Reconciliation" },
    ],
    architecture: ["Suprema Devices", "Suprema SDK", "C# Sync Engine", "ASP.NET", "MySQL"],
  },
  {
    slug: "dinero-payroll",
    index: "05",
    title: "Dinero Payroll",
    subtitle: "Payroll Management System",
    role: "Module Lead",
    type: "Windows Application",
    category: "Desktop",
    accent: ["#f59e0b", "#ef4444"],
    cover: "payroll",
    summary:
      "A fully dynamic payroll engine with Fixed, Monthly and Conditional components plus automated statutory output.",
    stack: ["dotnet", "oracle"],
    highlights: [
      "Designed a fully dynamic payroll engine — Fixed, Monthly and Conditional components.",
      "Automated state-act-wise statutory registers and TDS documents.",
    ],
    metrics: [
      { value: "3", label: "Component types" },
      { value: "State", label: "Act-wise registers" },
      { value: "TDS", label: "Auto documents" },
    ],
    architecture: ["VB.NET WinForms", "Payroll Engine", "Statutory Rules", "Oracle 11g"],
  },
  {
    slug: "clcs-portal",
    index: "06",
    title: "CLCS Portal",
    subtitle: "Contract Labour Web Portal",
    role: "Module Lead",
    type: "Web Application",
    category: "Web",
    accent: ["#eab308", "#fb923c"],
    cover: "portal",
    summary:
      "A 3-tier Contract Labour Management System with responsive UI, mail gateway integration and fast search.",
    stack: ["dotnet", "csharp", "mysql", "bootstrap"],
    highlights: [
      "Built a 3-tier CLMS with Bootstrap-responsive UI and SQL stored procedures.",
      "Integrated mail gateway notifications and fast / advanced search.",
    ],
    metrics: [
      { value: "3-Tier", label: "Architecture" },
      { value: "Mail", label: "Gateway alerts" },
      { value: "Fast", label: "Advanced search" },
    ],
    architecture: ["Bootstrap UI", "ASP.NET (C#)", "Stored Procedures", "MySQL 5.7"],
  },
];

export const education = [
  { degree: "MCA — Master of Computer Applications", school: "Maamallan Institute of Technology, Chennai", period: "2011 — 2014", score: "79%" },
  { degree: "B.Com — Computer Applications", school: "Sri Kaliswari College, Sivakasi", period: "2008 — 2011", score: "68%" },
];

export const certifications = [
  { title: "Google AI Essentials", org: "Google · Coursera (ID 7WPUAJ5Z4F0O)", year: "2025", icon: "ai" },
  { title: ".NET Technology Certificate", org: "Zero Tech Computer Technology", year: "2010", icon: "cert" },
  { title: "Diploma in Hardware & Networking", org: "Arasan Ganeshan Polytechnic", year: "2010", icon: "network" },
  { title: "HDCT — Honour Diploma in Computer Teacher Training", org: "Computer Teacher Training", year: "2009", icon: "teach" },
  { title: "1st Prize — Debugging", org: "Inter-College Technical Competition", year: "", icon: "trophy" },
  { title: "Certified Martial Arts Trainer", org: "Karate & Sqay", year: "", icon: "karate" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];
