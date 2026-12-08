"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siGithub } from "simple-icons";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Project } from "@/data/projects";

type ProjectPreviewProps = {
  project: Project;
  open: boolean;
  onClose: () => void;
};

export function ProjectPreview({ project, open, onClose }: ProjectPreviewProps) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const paragraphs = project.about ?? [project.summary, project.highlight];
  const categoryTags = project.tags ?? [project.kicker];

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          onMouseEnter={(event) => event.stopPropagation()}
          onMouseMove={(event) => event.stopPropagation()}
        >
          <motion.button
            type="button"
            aria-label={site.closePreview}
            className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
            onClick={onClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[12px] border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase text-muted">
                <span>{site.projectBreadcrumb}</span>
                <span aria-hidden>/</span>
                <span>{project.year}</span>
                {project.featured ? (
                  <>
                    <span aria-hidden>/</span>
                    <span className="text-fg">{site.featuredBadge}</span>
                  </>
                ) : null}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={site.closePreview}
                onClick={onClose}
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[6px] border border-border text-muted transition-colors duration-200 hover:border-accent hover:text-fg"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover object-[center_48%]"
              />
            </div>

            <div className="border-b border-border px-6 py-6">
              <div className="flex flex-wrap items-center gap-2">
                {categoryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wider uppercase text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="mt-3 text-[28px] leading-tight font-bold tracking-tight text-fg">
                {project.title}
              </h2>

              <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.65] text-muted">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-fg px-4 py-2 font-mono text-[12.5px] font-medium text-bg transition-colors duration-200 hover:bg-accent"
                >
                  {site.liveDemo}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[6px] border border-border bg-bg/50 px-4 py-2 font-mono text-[12.5px] text-fg transition-colors duration-200 hover:border-accent"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden>
                    <path d={siGithub.path} />
                  </svg>
                  {site.sourceLabel}
                  <ExternalLink className="size-3" aria-hidden />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 border-b border-border md:grid-cols-[1.6fr_1fr]">
              <div className="border-b border-border md:border-r md:border-b-0">
                <div className="border-b border-border px-6 py-3 font-mono text-[11px] tracking-wider uppercase text-muted">
                  {site.aboutHeading}
                </div>
                <div className="space-y-4 px-6 py-5 text-[14px] leading-[1.7] text-muted">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {project.metrics ? (
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                      {project.metrics.map((metric) => (
                        <li key={metric.label} className="font-mono text-[12.5px] text-muted">
                          <span className="font-medium text-fg">{metric.value}</span> {metric.label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              <div>
                <div className="border-b border-border px-6 py-3 font-mono text-[11px] tracking-wider uppercase text-muted">
                  {site.techStackHeading}
                </div>
                <div className="px-6 py-5">
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] border border-border bg-bg/50 px-3 py-1.5 font-mono text-[12px] leading-none text-fg"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-6 py-3">
              <span className="font-mono text-[11px] tracking-wider uppercase text-muted">
                {project.title} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-mono text-[12px] text-muted transition-colors duration-200 hover:text-fg"
              >
                {site.closeLabel}
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
