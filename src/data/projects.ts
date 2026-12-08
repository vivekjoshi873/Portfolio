export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  highlight: string;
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
    kicker: "GitHub App",
    summary:
      "Reads the pull request diff, redacts secrets, and posts at most ten comments that each quote a real added line. If the change looks fine, it stays quiet.",
    highlight:
      "HMAC on the raw webhook, a dashboard that never holds a GitHub token, and a fake-LLM eval path so CI runs without vendor keys.",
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
    kicker: "Code explorer",
    summary:
      "Paste a GitHub URL and get a live map of how every file connects. Ask in plain English and the graph lights up as the answer walks through the code.",
    highlight:
      "D3 force graph, streaming answers, and a Monaco editor that opens the file the moment a node is mentioned.",
    tech: ["React", "Vite", "D3.js", "Monaco", "Zustand", "FastAPI", "PostgreSQL", "ChromaDB", "Docker"],
    live: "https://codebase-storyteller.vercel.app/",
    github: "https://github.com/vivekjoshi873/Codebase-Storyteller",
    image: "/code-telling.png",
    imageAlt: "Codebase Storyteller landing page: Read the code by asking it.",
  },
];
