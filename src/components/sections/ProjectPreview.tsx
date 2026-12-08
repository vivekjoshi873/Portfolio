"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect } from "react";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";

type ProjectPreviewProps = {
  project: Project;
  open: boolean;
  onClose: () => void;
};

export function ProjectPreview({ project, open, onClose }: ProjectPreviewProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
      <button
        type="button"
        aria-label={site.closePreview}
        className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <figure className="relative z-10 w-full max-w-5xl">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1920}
          height={1440}
          className="h-auto max-h-[80vh] w-full rounded-[12px] border border-border object-contain"
        />
        <figcaption className="mt-3 text-center font-mono text-[13px] text-muted">{project.title}</figcaption>
        <button
          type="button"
          aria-label={site.closePreview}
          onClick={onClose}
          className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full border border-border bg-bg/80 text-fg backdrop-blur-sm"
        >
          <X className="size-4" aria-hidden />
        </button>
      </figure>
    </div>
  );
}
