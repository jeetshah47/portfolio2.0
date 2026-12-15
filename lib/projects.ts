export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  tags: string[]
  category: "professional" | "client" | "personal"
  featured: boolean
  liveUrl?: string
  githubUrl?: string
  highlights: string[]
  /** Short label shown above the title, like the company or kind of work */
  org?: string
  /** One or two sentences for the home page card */
  blurb?: string
  /** Short stack line for cards */
  stackLine?: string
  /** Optional long-form case study */
  caseStudy?: CaseStudy
}

export type CaseStudyIcon = "card" | "shield" | "people" | "chart" | "mail" | "moon"

export type CaseStudy = {
  eyebrow: string
  heading: string
  intro: string
  facts: { label: string; value: string; href?: string }[]
  features: { title: string; body: string; icon: CaseStudyIcon; dark?: boolean }[]
  process?: { heading: string; body: string }
}

export const projects: Project[] = [
  {
    slug: "phoenix-lei-portal",
    title: "Phoenix – LEI Portal",
    tagline: "Production-grade Go backend for Legal Entity Identifier management",
    description:
      "Built a full-stack platform for LEI lifecycle management at Vayana Network. Handles LEI submissions, renewals, LOU transfers, and payment flows for enterprise clients.",
    tags: ["Go", "Gin", "MySQL", "GORM", "AWS", "Razorpay", "Docker"],
    category: "professional",
    featured: true,
    highlights: [
      "Integrated GLEIF, Felix, and Rubix APIs for LEI data",
      "Actor-model background workers for async LEI lifecycle management",
      "Razorpay payment flow with audit logs and RBAC",
      "AWS S3 document storage with PDF/Excel report generation",
      "Internationalization (i18n) support",
    ],
    org: "Vayana Network",
    blurb:
      "A Go backend for Legal Entity Identifier issuing and renewals, with GLEIF integrations, actor-style workers and Razorpay payments.",
    stackLine: "Go, Gin, MySQL, AWS",
  },
  {
    slug: "meeko-go",
    title: "Meeko.go – Org Management Microservice",
    tagline: "Enterprise-grade Go microservice for organization and user management",
    description:
      "Production Go microservice with clean architecture for managing organizations and users at scale. Implements enterprise-level security with Keycloak and ClamAV.",
    tags: ["Go", "Gin", "JWT", "Keycloak", "AWS SNS", "Docker", "ClamAV"],
    category: "professional",
    featured: true,
    highlights: [
      "Clean architecture: controllers → services → repositories",
      "JWT + Keycloak auth with RBAC and custom middleware",
      "Bulk user upload via Excel with ClamAV virus scanning",
      "AWS SNS notifications with Docker-based deployments",
    ],
    org: "Vayana Network",
    blurb:
      "A clean-architecture Go microservice for organisations and users, with Keycloak RBAC, bulk Excel upload and ClamAV scanning.",
    stackLine: "Go, Keycloak, AWS SNS, Docker",
  },
  {
    slug: "ssit-equitywala",
    title: "SSIT Finserv – Equitywala Research Platform",
    tagline: "Subscription platform for a SEBI-registered research analyst",
    description:
      "Freelance contract since May 2026. I'm the sole engineer on a monthly IT management retainer for SSIT Finserv (Equitywala): I took over the live research subscription web app and the company website, and own features, compliance flows, billing, and operations end to end.",
    tags: ["Node.js", "React", "Vite", "AWS", "Razorpay", "Paytm", "PayU"],
    category: "client",
    featured: true,
    liveUrl: "https://ssit.equitywala.com",
    highlights: [
      "Subscription billing across Razorpay, Paytm, and PayU with quarterly, half-yearly, and annual plans, upgrades, promo codes, and automatic GST invoices",
      "Reconciliation sweep that activates payments the gateway captured but the app missed",
      "SEBI compliance flows: KYC onboarding, consent capture, e-signed service agreements, DigiLocker-based KYC, and plan-gated report downloads",
      "Role-based access control, view-only associate logins, and a categorised audit trail with CSV export",
      "Admin statistics dashboard with CSV and Excel exports",
      "Email worker with editable templates, renewal and expiry reminders, and Zoom webinar sync",
      "Full redesign of the customer app in Nov 2026, based on subscriber feedback",
    ],
    org: "Client work, May 2026 to now",
    blurb:
      "The research subscription platform for a SEBI-registered analyst. I took over the live product as sole engineer and run billing, compliance and operations end to end.",
    stackLine: "Node.js, React with Vite, AWS",
    caseStudy: {
      eyebrow: "Client work, May 2026 to now",
      heading: "Running a live research subscription platform, alone.",
      intro:
        "SSIT Finserv (Equitywala) is a SEBI-registered research analyst. I took over their web app and company website as sole engineer on a monthly retainer, and own features, compliance, billing and operations end to end.",
      facts: [
        { label: "Role", value: "Sole engineer" },
        { label: "Type", value: "Monthly retainer" },
        { label: "Stack", value: "Node.js, React, AWS" },
        { label: "Live site", value: "ssit.equitywala.com", href: "https://ssit.equitywala.com" },
      ],
      features: [
        {
          icon: "card",
          title: "Billing across three gateways",
          body: "Razorpay, Paytm and PayU with quarterly, half-yearly and annual plans, upgrades, promo codes, TDS and automatic GST invoices. A reconciliation sweep activates payments the gateway captured but the app missed.",
        },
        {
          icon: "shield",
          title: "SEBI compliance flows",
          body: "KYC onboarding with address checks, consent capture, e-signed service agreements, a DigiLocker KYC centre, mandatory disclosures and plan-gated report downloads.",
        },
        {
          icon: "people",
          title: "Access and audit",
          body: "Role-based access, view-only associate logins, and a categorised audit trail of admin and customer actions with CSV export.",
        },
        {
          icon: "chart",
          title: "Admin statistics",
          body: "A dashboard of customers, plans, renewals, cities and payments by gateway, with CSV and Excel exports, so nobody waits on a developer for a report.",
        },
        {
          icon: "mail",
          title: "Automated operations",
          body: "A separate email worker with editable templates, renewal and expiry reminders, and Zoom webinar sync with reminder and materials emails.",
        },
        {
          icon: "moon",
          dark: true,
          title: "Customer app redesign",
          body: "In Nov 2026, a new home feed with pinned and recent reports, goal, market-cap and tag filters, month-wise reports and a dark theme, shaped by subscriber feedback.",
        },
      ],
      process: {
        heading: "How I work with the client",
        body: "I set up a project tracker for every request and gather requirements straight from their operations and compliance team, then ship in short release cycles. Since May 2026 that has meant 320+ commits and 89 of 123 tracked items closed.",
      },
    },
  },
  {
    slug: "supplierscout",
    title: "SupplierScout – Pharma Sourcing Intelligence",
    tagline: "Finds and ranks suppliers for a chemical by CAS number or name",
    description:
      "A sourcing tool for a pharma-intermediates business. It searches for manufacturers and suppliers of a chemical in parallel, scores each listing, and drafts quote and COA-request emails for the shortlist.",
    tags: ["Python", "FastAPI", "React", "SQLite", "SSE"],
    category: "client",
    featured: false,
    highlights: [
      "Ten async scrapers running in parallel with a search-provider fallback chain",
      "Live search progress streamed to the React UI over Server-Sent Events",
      "Results cached in SQLite for 7 days so repeat lookups return instantly",
      "Each listing scored 0–100 on COA availability, pharmacopoeia standard, purity, and price",
      "Generated quote and COA-request emails for shortlisted suppliers",
    ],
    org: "Client work",
    blurb:
      "Finds and scores pharma suppliers for a chemical by CAS number, running ten scrapers in parallel and streaming progress live.",
    stackLine: "Python, FastAPI, React, SSE",
  },
  {
    slug: "pitstop",
    title: "Pitstop – Car Service Booking App",
    tagline: "Mobile app for booking car servicing",
    description:
      "A car-service booking MVP for mobile, built in React Native and Expo and taken from prototype to device build.",
    tags: ["React Native", "Expo"],
    category: "personal",
    featured: false,
    highlights: [
      "Built and published the MVP with React Native and Expo",
      "Taken from prototype to a device build",
    ],
    org: "Mobile app",
    blurb: "A car-service booking app, taken from prototype to a device build in React Native and Expo.",
    stackLine: "React Native, Expo",
  },
  {
    slug: "crm-hub",
    title: "CRM Hub – Real-Time Project Management",
    tagline: "Real-time job card system for team collaboration",
    description:
      "WebSocket-powered project management tool with real-time updates. Reduced task completion time by 90% through instant sync across team members.",
    tags: ["Next.js", "PostgreSQL", "Socket.io", "TypeScript"],
    category: "personal",
    featured: false,
    highlights: [
      "Real-time Socket.io event system for instant updates",
      "90% reduction in task completion time",
      "30% improvement in team productivity",
      "CRUD operations with live collaboration",
    ],
    blurb: "Real-time job cards for teams over Socket.io",
    stackLine: "Next.js, PostgreSQL",
  },
  {
    slug: "artificium",
    title: "Artificium – AI Application Platform",
    tagline: "ChatGPT-like AI platform with text and image support",
    description:
      "Personal AI prompt system supporting text and image inputs via OpenAI APIs, with real-time communication between users and AI agents.",
    tags: ["React", "OpenAI API", "Socket.io", "Vite"],
    category: "personal",
    featured: false,
    highlights: [
      "OpenAI API integration for text and image input",
      "66% improvement in user interaction quality",
      "Socket.io real-time AI agent communication",
      "Vite-optimized frontend build",
    ],
    blurb: "A chat app for text and image prompts on the OpenAI API",
    stackLine: "React, Vite",
  },
  {
    slug: "heckto",
    title: "Heckto – Furniture E-Commerce",
    tagline: "Scalable furniture store with SSR and SEO optimization",
    description:
      "Full-stack Next.js e-commerce platform for furniture, leveraging SSR, SSG, and dynamic routing for maximum SEO performance.",
    tags: ["Next.js", "TypeScript", "CSS"],
    category: "personal",
    featured: false,
    highlights: [
      "46% increase in organic traffic via SSR/SSG",
      "32% reduction in page load times",
      "Dynamic routing and API routes",
    ],
    blurb: "A furniture store built for search, with SSR and SSG",
    stackLine: "Next.js, TypeScript",
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured)
}
