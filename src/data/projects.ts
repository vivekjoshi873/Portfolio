export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  title: string;
  year: string;
  isLive?: boolean;
  featured?: boolean;
  kicker: string;
  tags?: readonly string[];
  summary: string;
  highlight: string;
  about?: readonly string[];
  metrics?: readonly ProjectMetric[];
  tech: readonly string[];
  live: string;
  github: string;
  image: string;
  imageAlt: string;
};

export const projects: readonly Project[] = [
  {
    title: "ReviewRadar",
    year: "2026",
    isLive: true,
    featured: true,
    kicker: "GitHub App",
    tags: ["Fullstack", "GitHub App"],
    summary:
      "Reads the pull request diff, redacts secrets, and posts at most ten comments that each quote a real added line. If the change looks fine, it stays quiet.",
    highlight:
      "HMAC on the raw webhook, a dashboard that never holds a GitHub token, and a fake-LLM eval path so CI runs without vendor keys.",
    about: [
      "ReviewRadar is a GitHub App that listens to pull request webhooks, verifies HMAC signatures on the raw payload, and runs a filter → redact → detect → verify pipeline before posting at most ten inline comments—each quoting a real added line.",
      "Built with a comment-only workflow that never blocks merges, secret redaction before any LLM call, and an Auth.js GitHub OAuth dashboard backed by a same-origin BFF so the browser never holds a GitHub token.",
      "Includes a fake-LLM evaluation harness so CI runs deterministically without vendor keys, measured across 11 labeled diffs at 1.0 precision and 0.0 noise per clean PR.",
    ],
    metrics: [
      { label: "precision", value: "1.0" },
      { label: "noise / clean PR", value: "0.0" },
      { label: "comment cap", value: "10" },
    ],
    tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Pydantic", "Auth.js", "Docker"],
    live: "https://reviewly-topaz.vercel.app/",
    github: "https://github.com/vivekjoshi873/reviewly",
    image: "/review-radar.png",
    imageAlt: "ReviewRadar landing page: Stay quiet until the line is wrong.",
  },
  {
    title: "Codebase Storyteller",
    year: "2026",
    isLive: true,
    featured: true,
    kicker: "Code explorer",
    tags: ["Fullstack", "AI"],
    summary:
      "Paste a GitHub URL and get a live map of how every file connects. Ask in plain English and the graph lights up as the answer walks through the code.",
    highlight:
      "D3 force graph, streaming answers, and a Monaco editor that opens the file the moment a node is mentioned.",
    about: [
      "Codebase Storyteller ingests a GitHub repository URL, parses its file and import relationships into a live dependency map, and indexes source chunks in ChromaDB and PostgreSQL.",
      "When you ask a question in plain English, FastAPI streams the architectural explanation while the D3.js force-directed graph highlights referenced modules in real time.",
      "Clicking or mentioning any file node syncs directly with an embedded Monaco editor via Zustand state so you can inspect the exact source alongside the explanation.",
    ],
    tech: ["React", "Vite", "D3.js", "Monaco", "Zustand", "FastAPI", "PostgreSQL", "ChromaDB", "Docker"],
    live: "https://codebase-storyteller.vercel.app/",
    github: "https://github.com/vivekjoshi873/Codebase-Storyteller",
    image: "/code-telling.png",
    imageAlt: "Codebase Storyteller landing page: Read the code by asking it.",
  },
];
