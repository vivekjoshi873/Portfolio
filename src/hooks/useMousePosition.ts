"use client";

import { useEffect, useRef, type RefObject } from "react";

export function useMousePosition(target: RefObject<HTMLElement | null>) {
  const point = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const element = target.current;
    if (!element) return;

    const onMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      point.current.x = event.clientX - rect.left;
      point.current.y = event.clientY - rect.top;
    };

    const onLeave = () => {
      point.current.x = -9999;
      point.current.y = -9999;
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);
    return () => {
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
    };
  }, [target]);

  return point;
}
