"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { ExperienceItem } from "@/components/sections/ExperienceItem";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Experience() {
  const trackRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.85", "end 0.45"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="experience" title={site.sections.experience}>
      <div className="relative">
        <div aria-hidden className="absolute top-2 bottom-2 left-[4px] w-px bg-border" />
        <motion.div
          aria-hidden
          style={{ scaleY: reduce ? 1 : scaleY }}
          className="absolute top-2 bottom-2 left-[4px] w-px origin-top bg-accent"
        />
        <ol ref={trackRef} className="flex flex-col gap-10">
          {experience.map((role) => (
            <ExperienceItem key={`${role.company}-${role.title}`} role={role} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
