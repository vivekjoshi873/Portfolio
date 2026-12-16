"use client";

import { useRef } from "react";
import { CornerDots, MarginHatch } from "@/components/layout/FrameMarks";
import { BannerCrosshair } from "@/components/sections/BannerCrosshair";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { useDotGrid } from "@/hooks/useDotGrid";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Banner() {
  const frameRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useDotGrid(canvasRef, frameRef, reduce);

  return (
    <section ref={frameRef} className="relative aspect-[21/6] border-b border-border">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <BannerCrosshair frameRef={frameRef} reduce={reduce} />
      <a
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 bottom-3 z-10 border border-border bg-bg/80 px-3 py-1.5 font-mono text-[13px] text-fg backdrop-blur-sm transition-colors duration-200 hover:border-accent sm:right-5 sm:bottom-5"
      >
        {site.resumeLabel}
      </a>
      <CornerDots />
      <MarginHatch />
    </section>
  );
}
