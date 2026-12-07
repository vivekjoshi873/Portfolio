export type Role = {
  title: string;
  company: string;
  period: string;
  bullets: readonly string[];
};

export const experience: readonly Role[] = [
  {
    title: "Full-Stack Developer",
    company: "Big Feathers",
    period: "Jun 2026 - Present",
    bullets: [
      "Engineered an Instagram comment-to-DM automation workflow from scratch with Node.js, sending relevant product links straight to users' inboxes.",
      "Built end-to-end web apps across e-commerce, real estate and fintech, connecting responsive interfaces to backend services.",
      "Built reusable interfaces with React.js, Next.js, TypeScript and Tailwind CSS using a component-driven architecture.",
      "Implemented backend logic with Node.js and REST APIs: server-side logic, data processing and frontend integration.",
    ],
  },
  {
    title: "AI Product Engineer",
    company: "Ravan.ai",
    period: "Dec 2025 - May 2026",
    bullets: [
      "Owned and scaled 2 production frontend platforms, architecting core UI systems from scratch for performance and scalability.",
      "Built frontends for CloserX and SnowieAI (AI voice agent platforms) with LiveKit and ElevenLabs for real-time voice calling.",
      "Built interactive voice agent interfaces with calling workflows and real-time UI interactions.",
      "Developed Maya's admin panel for a WhatsApp-based AI chatbot with tool-calling workflows and chat session management.",
    ],
  },
  {
    title: "Front-End Developer Intern",
    company: "The Entrepreneurship Network",
    period: "Jul 2025 - Dec 2025",
    bullets: [
      "Led the end-to-end rebrand of the website and admin dashboard with TypeScript, Vite and Next.js.",
      "Improved stability with Cypress tests and Zustand state management.",
      "Built a scalable Frontend-for-Backend (FFB) architecture on Next.js 14 with SSR, improving performance and search visibility.",
      "Built a fully responsive, mobile-first UI with Tailwind CSS.",
    ],
  },
];
