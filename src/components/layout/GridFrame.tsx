import type { ReactNode } from "react";

export function GridFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="relative mx-auto min-h-screen w-full max-w-[950px] border-x border-border">
        {children}
      </div>
    </div>
  );
}
