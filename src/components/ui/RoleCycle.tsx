"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HOLD_MS = 3000;

export function RoleCycle() {
  const reduce = useReducedMotion();
  const roles = profile.roles;
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [ready, reduce, roles.length]);

  const cycling = ready && !reduce;

  return (
    <span className="block font-mono text-[13px] text-muted">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="block overflow-hidden">
        {cycling ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roles[index]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="block"
            >
              {roles[index]}
            </motion.span>
          </AnimatePresence>
        ) : (
          <span className="block">{reduce ? roles.join(" · ") : roles[0]}</span>
        )}
      </span>
    </span>
  );
}
