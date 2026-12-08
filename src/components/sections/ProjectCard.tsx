"use client";

import Image from "next/image";
import { Eye } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Chip } from "@/components/ui/Chip";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  onMove: (event: MouseEvent<HTMLElement>) => void;
  onLeave: () => void;
};

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-full border border-border bg-bg/80 text-fg backdrop-blur-sm transition-colors duration-200 hover:border-accent";

export function ProjectCard({ project, onMove, onLeave }: ProjectCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article
      onMouseEnter={onMove}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="flex h-full flex-col rounded-[12px] border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_40px_color-mix(in_srgb,var(--accent)_22%,transparent)] motion-reduce:hover:translate-y-0"
    >
      <div className="relative -mx-5 -mt-5 mb-5 aspect-[4/3] overflow-hidden border-b border-border">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 420px, 100vw"
          className="object-cover object-[center_42%]"
        />
        <button
          type="button"
          aria-label={`${site.previewLabel} ${project.title}`}
          onClick={() => setOpen(true)}
          className={`${iconButton} absolute top-3 right-3`}
        >
          <Eye className="size-4" aria-hidden />
        </button>
      </div>
      <p className="font-mono text-[13px] text-muted">{project.kicker}</p>
      <h3 className="mt-2 font-serif text-[28px] leading-none">{project.title}</h3>
      <p className="mt-3 text-[17px] leading-[1.7] text-muted">{project.summary}</p>
      <p className="mt-3 text-[17px] leading-[1.7]">{project.highlight}</p>
      {project.metrics ? (
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {project.metrics.map((metric) => (
            <li key={metric.label} className="font-mono text-[13px] text-muted">
              <span className="text-fg">{metric.value}</span> {metric.label}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-5 font-mono text-[13px] text-muted">{site.techLabel}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-4 pt-5">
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
      <ProjectPreview project={project} open={open} onClose={() => setOpen(false)} />
    </article>
  );
}
