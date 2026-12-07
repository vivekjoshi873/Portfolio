import clsx from "clsx";
import type { ReactNode } from "react";

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center border border-border px-2.5 py-1 font-mono text-[13px] leading-none text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}
