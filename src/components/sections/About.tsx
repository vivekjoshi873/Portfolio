import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function About() {
  return (
    <Section id="about" title={site.sections.about}>
      <ul className="flex flex-col gap-6">
        {profile.about.map((paragraph) => (
          <li key={paragraph} className="flex gap-4">
            <span aria-hidden className="mt-[0.75em] size-1.5 shrink-0 bg-accent" />
            <p className="text-[17px] leading-[1.7]">{paragraph}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
