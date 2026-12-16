"use client";

import { useEffect, type RefObject } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

const DOT = 2;
const GAP = 16;
const RANGE = 120;
const LERP = 0.15;

function hexToRgb(hex: string) {
  const value = hex.trim().replace("#", "");
  if (value.length !== 6) return null;
  const num = Number.parseInt(value, 16);
  if (Number.isNaN(num)) return null;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255] as const;
}

function mix(base: string, accent: string, amount: number) {
  const from = hexToRgb(base);
  const to = hexToRgb(accent);
  if (!from || !to) return amount > 0.2 ? accent : base;
  const channels = from.map((channel, index) =>
    Math.round(channel + (to[index] - channel) * amount),
  );
  return `rgb(${channels[0]} ${channels[1]} ${channels[2]})`;
}

export function useDotGrid(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  frameRef: RefObject<HTMLElement | null>,
  reduce: boolean,
) {
  const mouse = useMousePosition(frameRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const current = { x: -9999, y: -9999 };
    let frameId = 0;
    let visible = true;

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      return {
        base: style.getPropertyValue("--muted").trim(),
        accent: style.getPropertyValue("--accent").trim(),
      };
    };

    const resize = () => {
      const { width, height } = frame.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { width, height } = frame.getBoundingClientRect();
      context.clearRect(0, 0, width, height);
      const { base, accent } = readColors();
      const now = reduce ? 0 : performance.now() * 0.001;
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const distance = Math.hypot(x - current.x, y - current.y);
          const influence = reduce ? 0 : Math.max(0, 1 - distance / RANGE);
          const wave = reduce ? 0 : (Math.sin(x * 0.045 + y * 0.03 - now * 1.15) + 1) / 2;
          const amount = Math.min(1, influence + wave * 0.42 * (1 - influence * 0.85));
          context.fillStyle = amount > 0 ? mix(base, accent, amount) : base;
          context.beginPath();
          context.arc(x, y, (DOT / 2) * (1 + amount * 1.2), 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const tick = () => {
      if (!visible) return;
      current.x += (mouse.current.x - current.x) * LERP;
      current.y += (mouse.current.y - current.y) * LERP;
      draw();
      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frameId);
      if (reduce || !visible) {
        draw();
        return;
      }
      frameId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      resize();
      draw();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frameId);
    });

    const themeObserver = new MutationObserver(() => draw());

    resize();
    observer.observe(frame);
    window.addEventListener("resize", onResize);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    start();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [canvasRef, frameRef, mouse, reduce]);
}
