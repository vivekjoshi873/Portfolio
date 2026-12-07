# Vivek Joshi — Portfolio

Personal site for Vivek Joshi, a full-stack developer. Dark-first layout with a light theme, a centered column, serif headings, and a command palette.

## Stack

Next.js 15 (App Router), TypeScript, Tailwind CSS, Zustand, and Framer Motion.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Content

All visible copy lives in `src/data`. Edit those files instead of hardcoding text in components.

| File | What it holds |
|---|---|
| `src/data/profile.ts` | Name, role, location, about, email, social links |
| `src/data/skills.ts` | Skill groups and the marquee |
| `src/data/experience.ts` | Roles and bullets |
| `src/data/projects.ts` | Project cards |
| `src/data/education.ts` | Degree |
| `src/data/site.ts` | Nav labels, site URL, command palette text |

## Replace before you ship

- `public/avatar.jpg` — profile photo. Until this file exists, the page shows the initials VJ.
- `public/Vivek_Resume.pdf` — file opened by **View Resume**.
- `live` and `github` in `src/data/projects.ts` for ReviewRadar and CryptoTrack.
- `url` in `src/data/site.ts` — used for the canonical URL, sitemap, Open Graph, and JSON-LD.

## Deploy

Deploy on Vercel. The production site URL should match `url` in `src/data/site.ts`.
