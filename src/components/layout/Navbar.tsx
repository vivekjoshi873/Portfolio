"use client";

import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { CornerDots, MarginHatch } from "@/components/layout/FrameMarks";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { useUiStore } from "@/store/ui";

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-full border border-border text-fg transition-colors duration-200 hover:border-accent";

function NavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative font-mono text-[13px] text-muted hover:text-fg"
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-[250ms] ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
    </a>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const setPaletteOpen = useUiStore((state) => state.setPaletteOpen);

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="font-serif text-[28px] leading-none">
          {profile.logo}
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label={site.groups.navigate}>
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
          <button type="button" className={iconButton} aria-label={site.searchLabel} onClick={() => setPaletteOpen(true)}>
            <Search className="size-4" aria-hidden />
          </button>
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" className={iconButton} aria-label={site.searchLabel} onClick={() => setPaletteOpen(true)}>
            <Search className="size-4" aria-hidden />
          </button>
          <ThemeToggle />
          <button
            type="button"
            className={iconButton}
            aria-label={menuOpen ? site.closeMenuLabel : site.menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="flex flex-col gap-4 border-t border-border px-5 py-4 md:hidden" aria-label={site.groups.navigate}>
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} onClick={() => setMenuOpen(false)} />
          ))}
        </nav>
      ) : null}
      <CornerDots edges="both" />
      <MarginHatch />
    </header>
  );
}
