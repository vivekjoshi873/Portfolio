"use client";

import type { MouseEvent } from "react";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";
import { Chip } from "@/components/ui/Chip";

type ProjectCardProps = {
  project: Project;
  onMove: (event: MouseEvent<HTMLElement>) => void;
  onLeave: () => void;
};

export function ProjectCard({ project, onMove, onLeave }: ProjectCardProps) {
  return (
    <article
      onMouseEnter={onMove}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="flex h-full flex-col rounded-[12px] border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_40px_color-mix(in_srgb,var(--accent)_22%,transparent)] motion-reduce:hover:translate-y-0"
    >
      <h3 className="font-serif text-[28px] leading-none">{project.title}</h3>
      <p className="mt-3 text-[17px] leading-[1.7] text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-4">
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] text-fg underline-offset-4 hover:text-accent hover:underline"
        >
          {site.liveDemo}
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] text-muted underline-offset-4 hover:text-fg hover:underline"
        >
          {site.githubLabel}
        </a>
      </div>
    </article>
  );
}
