"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { site } from "@/data/site";
import { toggleWithTransition } from "@/lib/view-transition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useThemeStore } from "@/store/theme";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggle = useThemeStore((state) => state.toggle);
  const reduce = useReducedMotion();
  const animated = useRef(false);

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    animated.current = true;
    void toggleWithTransition(event, toggle);
  }

  const spin = animated.current && !reduce;

  return (
    <button
      type="button"
      aria-label={site.themeToggleLabel}
      onClick={onClick}
      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-fg transition-colors duration-200 hover:border-accent"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="flex"
          initial={spin ? { opacity: 0, rotate: -90 } : false}
          animate={{ opacity: 1, rotate: 0 }}
          exit={spin ? { opacity: 0, rotate: 90 } : undefined}
          transition={{ duration: 0.3 }}
        >
          {theme === "dark" ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
