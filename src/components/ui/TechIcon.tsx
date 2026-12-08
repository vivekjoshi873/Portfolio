import type { LucideIcon } from "lucide-react";
import {
  Braces,
  BrainCircuit,
  Code2,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  Webhook,
  Workflow,
} from "lucide-react";
import {
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siJavascript,
  siLinux,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siReactquery,
  siRedis,
  siRedux,
  siRender,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

const brandIcons: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Go: siGo,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "TanStack Query": siReactquery,
  Redux: siRedux,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  "GitHub Apps": siGithub,
  Docker: siDocker,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  Vercel: siVercel,
  Render: siRender,
  Linux: siLinux,
  Postman: siPostman,
};

const fallbackIcons: Record<string, { icon: LucideIcon; colorClass: string }> = {
  Zustand: { icon: Layers, colorClass: "text-amber-600 dark:text-amber-400" },
  "REST APIs": { icon: Braces, colorClass: "text-emerald-600 dark:text-emerald-400" },
  "LLM APIs (Gemini, Groq, OpenAI)": {
    icon: BrainCircuit,
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  "Prompt engineering": { icon: Sparkles, colorClass: "text-fuchsia-600 dark:text-fuchsia-400" },
  "Auth.js": { icon: ShieldCheck, colorClass: "text-purple-600 dark:text-purple-400" },
  OAuth: { icon: KeyRound, colorClass: "text-sky-600 dark:text-sky-400" },
  "Webhooks (HMAC)": { icon: Webhook, colorClass: "text-rose-600 dark:text-rose-400" },
  "CI/CD": { icon: Workflow, colorClass: "text-cyan-600 dark:text-cyan-400" },
};

function isDarkHex(hex: string): boolean {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 45;
}

type TechIconProps = {
  name: string;
  className?: string;
  decorative?: boolean;
};

export function TechIcon({ name, className = "size-6", decorative = false }: TechIconProps) {
  const brand = brandIcons[name];
  const fallback = fallbackIcons[name];
  const LucideComponent = fallback?.icon ?? Code2;

  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      title={name}
      className="inline-flex items-center justify-center"
    >
      {brand ? (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          style={isDarkHex(brand.hex) ? undefined : { color: `#${brand.hex}` }}
          className={`${className}${isDarkHex(brand.hex) ? " text-fg" : ""}`}
          aria-hidden="true"
        >
          <path d={brand.path} />
        </svg>
      ) : (
        <LucideComponent
          className={`${className} ${fallback?.colorClass ?? "text-accent"}`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </span>
  );
}
