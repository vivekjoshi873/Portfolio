export type Project = {
  title: string;
  summary: string;
  highlights: readonly string[];
  eval?: string;
  tech: readonly string[];
  live: string;
  github: string;
};

export const projects: readonly Project[] = [
  {
    title: "ReviewRadar",
    summary:
      "A GitHub App that reviews pull request diffs and posts at most ten comment notes, each quoting an added line.",
    highlights: [
      "HMAC webhook verification, secret redaction before any LLM call, comment-only flow that never blocks merges, Auth.js GitHub OAuth dashboard via a same-origin BFF so the browser never holds a GitHub token.",
    ],
    eval: "11 labeled diffs, precision 1.0, recall 0.111, noise per clean PR 0.0.",
    tech: ["FastAPI", "Redis/ARQ", "PostgreSQL", "Next.js 15", "Auth.js", "Render", "Vercel"],
    live: "https://reviewradar.vercel.app",
    github: "https://github.com/vivekjoshi873/reviewradar",
  },
  {
    title: "CryptoTrack",
    summary: "A real-time crypto dashboard covering 5000+ coins with polling and caching.",
    highlights: [
      "Interactive Recharts visualizations, Framer Motion animations, 95+ Lighthouse scores, CI/CD.",
    ],
    tech: ["Next.js 15", "TypeScript", "TanStack Query", "Recharts", "Framer Motion"],
    live: "https://cryptotrack.vercel.app",
    github: "https://github.com/vivekjoshi873/cryptotrack",
  },
];
