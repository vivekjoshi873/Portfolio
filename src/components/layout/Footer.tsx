import { CornerDots } from "@/components/layout/FrameMarks";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-b border-border px-5 py-8 md:px-8">
      <p className="font-mono text-[13px] text-muted">
        © {new Date().getFullYear()} {profile.name}. {site.footerNote}
      </p>
      <CornerDots />
    </footer>
  );
}
