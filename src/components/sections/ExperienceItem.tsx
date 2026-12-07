"use client";

import { useState } from "react";
import { site } from "@/data/site";
import type { Role } from "@/data/experience";

export function ExperienceItem({ role }: { role: Role }) {
  const [open, setOpen] = useState(false);
  const visible = open ? role.bullets : role.bullets.slice(0, 2);

  return (
    <li className="relative pl-8">
      <span aria-hidden className="absolute top-1.5 left-0 size-[11px] border border-border bg-bg" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="text-[17px] leading-snug">
          {role.title}
          <span className="text-muted">, {role.company}</span>
        </h3>
        <p className="shrink-0 font-mono text-[13px] text-muted">{role.period}</p>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {visible.map((bullet) => (
          <li key={bullet} className="text-[17px] leading-[1.7] text-muted">
            {bullet}
          </li>
        ))}
      </ul>
      {role.bullets.length > 2 ? (
        <button
          type="button"
          className="mt-3 font-mono text-[13px] text-accent underline-offset-4 hover:underline"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? site.showLess : site.showMore}
        </button>
      ) : null}
    </li>
  );
}
