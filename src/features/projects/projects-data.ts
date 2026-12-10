export type ProjectId = "veda-ai" | "akshar" | "contesthub" | "literary-circle" | "sevasamagra" | "ai-gateway" | "prakriti" | "finsentinel-ai" | "superr-pressure-lab";

export type Project = {
  id: ProjectId;
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  preview: { src: string; alt: string; fit?: "cover" | "contain" };
  githubHref: string;
  liveHref?: string;
  status: string;
  metric: string;
  hasDissector?: boolean;
};

export const projects = [
  {
    id: "literary-circle",
    title: "Literary Circle Platform",
    eyebrow: "High-Performance Event Platform",
    description:
      "A student-body event system with adaptive media, secured via Firebase and Cloudflare, delivering blazingly fast UX powered by Vite.",
    tags: ["React", "Vite", "Tailwind", "Firebase"],
    preview: {
      src: "/assets/projects/literarycircle.png",
      alt: "Literary Circle Platform Screenshot"
    },
    githubHref: "https://github.com/rauni-rainy/LC-NITD",
    liveHref: "https://www.lcnitd.co.in/",
    status: "Event infrastructure",
    metric: "Cloudflare Secured"
  },
  {
    id: "veda-ai",
    title: "VedaAI",
    eyebrow: "AI Assignment Creator",
    description:
      "An enterprise-grade AI-powered assignment generator utilizing Google Gemini and Puppeteer. Features an event-driven architecture with BullMQ, Redis, and WebSockets for non-blocking PDF generation, fully containerized on Google Cloud Run.",
    tags: ["Next.js", "Node.js", "MongoDB", "Redis", "BullMQ", "Docker", "Puppeteer", "Google Gemini", "WebSockets"],
    preview: {
      src: "/assets/projects/veda-ai-assignment.png",
      alt: "VedaAI Dashboard Screenshot"
    },
    githubHref: "https://github.com/rauni-rainy/Assign-Ved",
    liveHref: "https://veda-frontend-170572969444.us-central1.run.app/",
    status: "Production OS",
    metric: "Asynchronous AI Generation"
  },
  {
    id: "finsentinel-ai",
    title: "FinSentinel AI",
    eyebrow: "Financial investigation",
    description:
      "Analysts upload a transaction ledger in Next.js. FastAPI parses the file, DuckDB normalizes the rows, and PostgreSQL stores the payments. A statistical screener flags unusual transactions. Analysts can follow a LangGraph investigation in the reviewer cockpit and report their findings.",
    tags: ["LangGraph", "pgvector", "Python", "AI Agents", "Next.js", "FastAPI", "DuckDB", "PostgreSQL"],
    preview: {
      src: "/assets/projects/finsentinel-ai.webp",
      alt: "FinSentinel reviewer cockpit showing a flagged payment, its investigation trace, and related transactions",
      fit: "contain"
    },
    githubHref: "https://github.com/rauni-rainy/FinSentinel-AI",
    status: "Analyst review",
    metric: "Transaction screening"
  },
  {
    id: "akshar",
    title: "Akshar",
    eyebrow: "Social publishing platform",
    description:
      "A dedicated platform for writers featuring a proprietary Structured Review Engine, multi-format publishing, and threaded discussions.",
    tags: ["Next.js", "Tailwind v4", "PostgreSQL", "React Quill"],
    preview: {
      src: "/assets/projects/akshar.png.png",
      alt: "Akshar Platform Screenshot - The Internet is Broken"
    },
    githubHref: "https://github.com/rauni-rainy/Akshar",
    liveHref: "https://akshar-hfs-projects-049a2beb.vercel.app",
    status: "Soon to launch as a startup",
    metric: "Structured Peer-Reviews"
  },
  {
    id: "superr-pressure-lab",
    title: "SupeRR Pressure Lab",
    eyebrow: "Cricket analytics",
    description:
      "Explore batter and bowler rankings from 813 completed IPL and T20I matches (2022–2026). Recreate pre-ball pressure in either innings, compare runs, dismissals and wickets with fair expectations, and see how quality, uplift and repeatability contribute to reliability. The evidence plot shows all eligible players, with a separate availability overlay for Rajasthan Royals’ 2027 IPL auction.",
    tags: ["JavaScript", "Chart.js", "HTML", "CSS", "GitHub Pages"],
    preview: {
      src: "/assets/projects/superr-pressure-lab.webp",
      alt: "Batter reliability rankings alongside Tristan Stubbs’ pressure score and supporting match data",
      fit: "contain"
    },
    githubHref: "https://github.com/rauni-rainy/rr-pressure-lab",
    liveHref: "https://rauni-rainy.github.io/rr-pressure-lab/",
    status: "Frontend only",
    metric: "55 / 30 / 15 reliability model"
  },
  {
    id: "sevasamagra",
    title: "SevaSamagra AI",
    eyebrow: "AI Spatial Intelligence OS",
    description:
      "An intelligent NGO OS transforming unstructured field calls into actionable spatial data via a Zero-UI voice pipeline (Twilio + Google GenAI) and real-time PostGIS mapping.",
    tags: ["Next.js", "FastAPI", "Google GenAI", "PostGIS"],
    preview: {
      src: "/assets/projects/sevasamagraai.png",
      alt: "SevaSamagra AI Dashboard Screenshot"
    },
    githubHref: "https://github.com/rauni-rainy/SevaSamagra-AI",
    liveHref: "https://seva-frontend-204620046295.asia-south1.run.app/",
    status: "Impact ops",
    metric: "Zero-UI Voice Pipeline"
  },
  {
    id: "contesthub",
    title: "ContestHub",
    eyebrow: "Real-Time Competitive Platform",
    description:
      "A fully-featured competitive programming platform powered by WebSockets, featuring real-time leaderboards and strict fullscreen anti-cheat enforcement.",
    tags: ["Next.js", "Node.js", "Socket.io", "Docker"],
    preview: {
      src: "/assets/projects/contesthub.png",
      alt: "ContestHub Screenshot - Real-Time Platform"
    },
    githubHref: "https://github.com/rauni-rainy/Iship-Task",
    liveHref: "https://iship-frontend-140680379311.us-central1.run.app/",
    status: "Security engine",
    metric: "Secure Anti-Cheat & WebSockets",
    hasDissector: true
  },
  {
    id: "ai-gateway",
    title: "AI API Gateway",
    eyebrow: "Ultra-fast LLM Reverse Proxy",
    description:
      "A production-ready reverse proxy built in Go to manage LLM API traffic. Implements circuit breakers, cache stampede locks, and semantic vector caching to solve cost, latency, and resiliency bottlenecks.",
    tags: ["Go", "Redis", "PostgreSQL", "Rate Limiting"],
    preview: {
      src: "/assets/projects/ai-api-gateway-go-img.png",
      alt: "AI API Gateway Code Architecture"
    },
    githubHref: "https://github.com/rauni-rainy/ai-gateway-GOLANG",
    status: "Infrastructure",
    metric: "High Concurrency & Caching"
  },
  {
    id: "prakriti",
    title: "Prakriti",
    eyebrow: "South Asian Pharmacogenomics",
    description:
      "A clinical web platform that generates drug response cards calibrated against South Asian allele frequencies. It cross-references CPIC guidelines with genomic files to flag critical metabolic interactions, such as isoniazid/NAT2 for TB.",
    tags: ["Next.js", "Python", "FastAPI", "PostgreSQL", "Google GenAI"],
    preview: {
      src: "/assets/projects/genomics-eval.png",
      alt: "Prakriti Pharmacogenomics Platform"
    },
    githubHref: "https://github.com/rauni-rainy/pharmacogenomics-Eval",
    status: "Clinical Research",
    metric: "Targeted Allele Frequencies"
  }
] satisfies Project[];
