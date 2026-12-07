"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorTooltipProps = {
  x: number;
  y: number;
  visible: boolean;
};

export function CursorTooltip({ x, y, visible }: CursorTooltipProps) {
  const reduce = useReducedMotion();
  if (!visible) return null;

  const position = { x: x + 14, y: y + 16 };

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[13px] text-fg"
      initial={{ ...position, opacity: 0 }}
      animate={{ ...position, opacity: 1 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              x: { type: "spring", stiffness: 300, damping: 25 },
              y: { type: "spring", stiffness: 300, damping: 25 },
              opacity: { duration: 0.15 },
            }
      }
    >
      {site.viewProject}
    </motion.div>
  );
}
