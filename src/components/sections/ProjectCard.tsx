"use client";

import Image from "next/image";
import { Globe } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { siGithub } from "simple-icons";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  onMove: (event: MouseEvent<HTMLElement>) => void;
  onLeave: () => void;
};

export function ProjectCard({ project, onMove, onLeave }: ProjectCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article
      onMouseEnter={onMove}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group/card relative flex h-full flex-col rounded-[14px] border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_40px_color-mix(in_srgb,var(--accent)_22%,transparent)] motion-reduce:hover:translate-y-0"
    >
      <button
        type="button"
        onClick={() => {
          onLeave();
          setOpen(true);
        }}
        aria-label={`${site.previewLabel} ${project.title}`}
        className="absolute inset-0 z-0 cursor-pointer rounded-[14px]"
      />

      <div className="hatch-bg pointer-events-none relative z-10 aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-border bg-bg pt-12 pl-7 pr-3">
        {project.isLive ? (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-[6px] border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] leading-none font-medium tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden />
            {site.liveBadge}
          </span>
        ) : null}
        {project.featured ? (
          <span className="absolute top-3 right-3 z-10 inline-flex items-center rounded-[6px] border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] leading-none font-medium tracking-wider uppercase text-amber-600 dark:text-amber-400">
            {site.featuredBadge}
          </span>
        ) : null}
        <div className="relative h-full w-full overflow-hidden rounded-t-[10px] border-t border-x border-border bg-card shadow-2xl">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 768px) 420px, 100vw"
            className="scale-[1.22] object-cover object-[center_50%] transition-transform duration-300 ease-out group-hover/card:scale-[1.26] motion-reduce:transition-none motion-reduce:group-hover/card:scale-[1.22]"
          />
        </div>
      </div>

      <div className="pointer-events-none relative z-10 mt-5 flex items-baseline justify-between gap-3">
        <h3 className="text-[19px] leading-snug font-semibold tracking-tight text-fg">
          {project.title}
        </h3>
        <span className="shrink-0 font-mono text-[13px] text-muted">{project.year}</span>
      </div>

      <p className="pointer-events-none relative z-10 mt-2.5 text-[14.5px] leading-[1.6] text-muted">
        {project.summary}
      </p>

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-5 pointer-events-none">
        <ul className="flex flex-wrap items-center gap-1.5">
          {project.tech.slice(0, 3).map((item) => (
            <li
              key={item}
              className="rounded-[6px] border border-border bg-bg/60 px-2.5 py-1 font-mono text-[12px] leading-none text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="pointer-events-auto flex shrink-0 items-center gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} ${site.liveDemo}`}
            title={site.liveDemo}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center justify-center text-muted transition-colors duration-200 hover:text-fg"
          >
            <Globe className="size-[17px]" aria-hidden />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} ${site.githubLabel}`}
            title={site.githubLabel}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center justify-center text-muted transition-colors duration-200 hover:text-fg"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-[17px]" aria-hidden>
              <path d={siGithub.path} />
            </svg>
          </a>
        </div>
      </div>

      <ProjectPreview project={project} open={open} onClose={() => setOpen(false)} />
    </article>
  );
}
