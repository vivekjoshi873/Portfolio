import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

const linkClass = "font-mono text-[13px] text-muted underline-offset-4 hover:text-fg hover:underline";

export function Contact() {
  return (
    <Section id="contact" title={site.sections.contact}>
      <ul className="flex flex-col gap-3">
        <li>
          <a className={linkClass} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </li>
        <li>
          <a className={linkClass} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            {site.linkedinLabel}
          </a>
        </li>
        <li>
          <a className={linkClass} href={profile.github} target="_blank" rel="noopener noreferrer">
            {site.githubLabel}
          </a>
        </li>
      </ul>
      <a
        href={`mailto:${profile.email}`}
        className="mt-10 flex items-center justify-center border border-border px-6 py-8 font-serif text-[40px] leading-none transition-colors duration-200 hover:border-accent hover:text-accent"
      >
        {site.letsTalk}
      </a>
    </Section>
  );
}
