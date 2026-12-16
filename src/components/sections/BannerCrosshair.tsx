"use client";

import { useEffect, useRef, type RefObject } from "react";
import { site } from "@/data/site";
import { useMousePosition } from "@/hooks/useMousePosition";

function pad(value: number) {
  return String(Math.max(0, Math.round(value))).padStart(3, "0");
}

export function BannerCrosshair({
  frameRef,
  reduce,
}: {
  frameRef: RefObject<HTMLElement | null>;
  reduce: boolean;
}) {
  const mouse = useMousePosition(frameRef);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const verticalRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reduce) return;
    let frameId = 0;

    const tick = () => {
      const frame = frameRef.current;
      const horizontal = horizontalRef.current;
      const vertical = verticalRef.current;
      const label = labelRef.current;
      if (!frame || !horizontal || !vertical || !label) return;

      const { x, y } = mouse.current;
      const hidden = x < 0 || y < 0;
      const { width, height } = frame.getBoundingClientRect();
      horizontal.style.opacity = hidden ? "0" : "0.45";
      vertical.style.opacity = hidden ? "0" : "0.45";
      label.style.opacity = hidden ? "0" : "1";

      if (!hidden) {
        horizontal.style.transform = `translateY(${y}px)`;
        vertical.style.transform = `translateX(${x}px)`;
        const left = x > width - 88 ? x - 76 : x + 12;
        const top = y > height - 36 ? y - 18 : y + 10;
        label.style.transform = `translate(${left}px, ${top}px)`;
        label.textContent = `${site.bannerX} ${pad(x)}  ${site.bannerY} ${pad(y)}`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [frameRef, mouse, reduce]);

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div ref={horizontalRef} className="absolute right-0 left-0 h-px bg-accent opacity-0" />
      <div ref={verticalRef} className="absolute top-0 bottom-0 w-px bg-accent opacity-0" />
      <p ref={labelRef} className="absolute top-0 left-0 font-mono text-[11px] text-muted opacity-0" />
    </div>
  );
}
