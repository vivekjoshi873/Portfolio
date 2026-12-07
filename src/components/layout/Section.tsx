"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CornerDots, MarginHatch } from "@/components/layout/FrameMarks";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      id={id}
      className="relative scroll-mt-20 border-b border-border"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative border-b border-border px-5 py-5 md:px-8">
        <h2 className="font-serif text-[32px] leading-none tracking-tight">{title}</h2>
        <CornerDots />
      </div>
      <div className="px-5 py-8 md:p-8">{children}</div>
      <CornerDots />
      <MarginHatch />
    </motion.section>
  );
}
