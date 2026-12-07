"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CursorTooltip } from "@/components/ui/CursorTooltip";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export function Projects() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  function onMove(event: MouseEvent<HTMLElement>) {
    setCursor({ x: event.clientX, y: event.clientY, visible: true });
  }

  return (
    <Section id="projects" title={site.sections.projects}>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard
              project={project}
              onMove={onMove}
              onLeave={() => setCursor((current) => ({ ...current, visible: false }))}
            />
          </li>
        ))}
      </ul>
      <CursorTooltip x={cursor.x} y={cursor.y} visible={cursor.visible} />
    </Section>
  );
}
