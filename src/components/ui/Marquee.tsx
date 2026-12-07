"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Chip } from "@/components/ui/Chip";

export function Marquee({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>
    );
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="font-mono text-[13px] whitespace-nowrap text-muted">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group relative overflow-hidden border-y border-border py-4">
      <div className="flex w-max gap-8 animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
