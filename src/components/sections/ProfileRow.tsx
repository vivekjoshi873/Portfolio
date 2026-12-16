"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { CornerDots, MarginHatch } from "@/components/layout/FrameMarks";
import { Avatar } from "@/components/ui/Avatar";
import { RoleCycle } from "@/components/ui/RoleCycle";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useUiStore } from "@/store/ui";

const rise = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export function ProfileRow({ hasAvatar }: { hasAvatar: boolean }) {
  const reduce = useReducedMotion();
  const setPaletteOpen = useUiStore((state) => state.setPaletteOpen);

  return (
    <section className="relative border-b border-border px-5 py-8 md:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <Avatar hasAvatar={hasAvatar} />
          <div>
            <motion.div
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            >
              <motion.h1 variants={rise} className="font-serif text-[48px] leading-none">
                {profile.name}
              </motion.h1>
              <motion.div variants={rise} className="mt-2">
                <RoleCycle />
              </motion.div>
            </motion.div>
            <p className="mt-3 flex items-center gap-1.5 font-mono text-[13px] text-muted">
              <MapPin className="size-3.5 shrink-0" aria-hidden />
              {profile.location}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label={site.commandLabel}
          onClick={() => setPaletteOpen(true)}
          className="inline-flex w-fit items-center rounded-full border border-border px-3 py-1.5 font-mono text-[13px] text-muted transition-colors duration-200 hover:border-accent hover:text-fg"
        >
          ⌘K
        </button>
      </div>
      <CornerDots />
      <MarginHatch />
    </section>
  );
}
