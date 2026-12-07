"use client";

import { useLayoutEffect } from "react";
import { useThemeStore } from "@/store/theme";

export function ThemeSync() {
  useLayoutEffect(() => {
    const theme = document.documentElement.classList.contains("light") ? "light" : "dark";
    useThemeStore.setState({ theme });
  }, []);

  return null;
}
