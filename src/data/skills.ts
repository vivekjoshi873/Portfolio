export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "TanStack Query", "Redux", "Zustand"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "PostgreSQL", "Redis"],
  },
  {
    label: "AI",
    items: ["LLM APIs (Gemini, Groq, OpenAI)", "Prompt engineering"],
  },
  {
    label: "Auth & GitHub",
    items: ["Auth.js", "OAuth", "GitHub Apps", "Webhooks (HMAC)"],
  },
  {
    label: "Infra",
    items: ["Docker", "Git", "GitHub Actions", "CI/CD", "Vercel", "Render", "Linux", "Postman"],
  },
];

export const marqueeItems: readonly string[] = skillGroups.flatMap((group) => group.items);
