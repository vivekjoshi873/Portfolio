"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useThemeStore } from "@/store/theme";
import { useUiStore } from "@/store/ui";

function Item({ label, onSelect }: { label: string; onSelect: () => void }) {
  return (
    <Command.Item onSelect={onSelect} className="px-3 py-2.5 font-mono text-[13px] text-fg">
      {label}
    </Command.Item>
  );
}

export function CommandPalette() {
  const open = useUiStore((state) => state.paletteOpen);
  const setOpen = useUiStore((state) => state.setPaletteOpen);
  const toggleTheme = useThemeStore((state) => state.toggle);
  const reduce = useReducedMotion();
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!useUiStore.getState().paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      document.querySelector<HTMLInputElement>("[cmdk-input]")?.focus();
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [open, setOpen]);

  const close = () => setOpen(false);
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    close();
  };
  const run = (action: () => void) => {
    action();
    close();
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[60] flex items-start justify-center px-5 pt-[12vh]">
          <motion.button
            type="button"
            aria-label={site.closeMenuLabel}
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            onClick={close}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={site.commandLabel}
            className="relative w-full max-w-lg overflow-hidden rounded-[12px] border border-border bg-card"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Command label={site.commandLabel} vimBindings={false} loop>
              <Command.Input
                placeholder={site.palettePlaceholder}
                className="w-full border-b border-border bg-transparent px-4 py-4 font-mono text-[13px] text-fg outline-none placeholder:text-muted"
              />
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center font-mono text-[13px] text-muted">
                  {site.paletteEmpty}
                </Command.Empty>
                <Command.Group heading={site.groups.navigate}>
                  <Item label={site.palette.jumpAbout} onSelect={() => jump("about")} />
                  <Item label={site.palette.jumpSkills} onSelect={() => jump("skills")} />
                  <Item label={site.palette.jumpExperience} onSelect={() => jump("experience")} />
                  <Item label={site.palette.jumpProjects} onSelect={() => jump("projects")} />
                  <Item label={site.palette.jumpContact} onSelect={() => jump("contact")} />
                </Command.Group>
                <Command.Group heading={site.groups.actions}>
                  <Item label={site.palette.toggleTheme} onSelect={() => run(toggleTheme)} />
                  <Item label={site.palette.openGithub} onSelect={() => run(() => window.open(profile.github, "_blank", "noopener,noreferrer"))} />
                  <Item label={site.palette.openLinkedin} onSelect={() => run(() => window.open(profile.linkedin, "_blank", "noopener,noreferrer"))} />
                  <Item label={site.palette.downloadResume} onSelect={() => run(() => window.open(profile.resume, "_blank", "noopener,noreferrer"))} />
                  <Item label={site.palette.emailMe} onSelect={() => run(() => { window.location.href = `mailto:${profile.email}`; })} />
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
