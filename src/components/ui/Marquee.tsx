"use client";

import { TechIcon } from "@/components/ui/TechIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Marquee({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="border-y border-border px-5 py-4 md:px-8">
        <ul className="flex flex-wrap items-center gap-6">
          {items.map((item) => (
            <li key={item}>
              <TechIcon name={item} className="size-6" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10" aria-hidden={hidden}>
      {items.map((item) => (
        <li
          key={item}
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-110 motion-reduce:hover:scale-100"
        >
          <TechIcon name={item} className="size-6" decorative={hidden} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group relative overflow-hidden border-y border-border py-4">
      <div className="flex w-max gap-10 animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
